// Demandes de devis du formulaire en 2 étapes (DevisBobex) — 02/12/2026, sécurisé le 02/12 (bobex/RAPPORT-securite.md).
// Fichier commun aux 11 sites (source : ~/leads-bruxelles/bobex/kit/devis-route.ts ; seules SITE et MAKE_WEBHOOK changent).
// 1. refuse les robots : champ piège « website » rempli, formulaire rempli en moins de 4 s (dureeMs) ;
// 2. vérifie les champs, la zone (Bruxelles + Wallonie) et le consentement : case cochée (accepte === true) ET texte
//    reçu identique, caractère pour caractère, au texte officiel archivé de la version (~/leads-bruxelles/bobex/versions/) ;
// 3. horodatage officiel de la preuve = heure du serveur (celle du navigateur est gardée à côté) ;
// 4. envoie la demande au relais (RELAIS_URL + RELAIS_SECRET, secrets du worker) : copie cockpit, contrôles anti-abus
//    (limites par IP et par téléphone, numéros et e-mails jetables → « à vérifier »), puis transmission au partenaire ;
// 5. copie Make (Google Sheet) UNIQUEMENT si le relais est injoignable (secours), jamais pour une demande de test.
import { NextResponse } from "next/server";

const SITE = "nettoyage-gouttieres-bruxelles.be";
const MAKE_WEBHOOK = "https://hook.eu1.make.com/9rl39iles3anfazn0o322yorpku1wwwj";
// Textes officiels de la case de consentement, par version de la politique (archivés avec empreinte sha256 dans
// ~/leads-bruxelles/bobex/versions/<version>/). Une nouvelle version = nouvelle entrée ici, dans le relais ET dans l'archive.
const CONSENTEMENTS: Record<string, { fr: string; nl: string }> = {
  "2026-12-02": {
    fr: "J'accepte que ma demande soit transmise à Bobex.com NV, qui la transmet à des professionnels de ma région pour recevoir des devis.",
    nl: "Ik ga ermee akkoord dat mijn aanvraag wordt doorgegeven aan Bobex.com NV, die ze doorstuurt naar vakmensen uit mijn regio om offertes te ontvangen.",
  },
  "2026-12-02-v2": {
    fr: "J'accepte que ma demande soit transmise à Bobex.com NV, qui la transmet à des professionnels de ma région pour recevoir des devis.",
    nl: "Ik ga ermee akkoord dat mijn aanvraag wordt doorgegeven aan Bobex.com NV, die ze doorstuurt naar vakmensen uit mijn regio om offertes te ontvangen.",
  },
};
const DUREE_MIN_MS = 4000;

const s = (v: unknown, max = 200) => String(v ?? "").replace(/[\u0000-\u001f]+/g, " ").trim().slice(0, max);
function telBelge(t: string): string | null {
  let d = (t || "").replace(/[^\d+]/g, "");
  if (d.startsWith("+32")) d = "0" + d.slice(3); else if (d.startsWith("0032")) d = "0" + d.slice(4); else if (/^32\d{8,9}$/.test(d)) d = "0" + d.slice(2);
  if (/^[1-9]\d{7,8}$/.test(d)) d = "0" + d;
  return /^0\d{8,9}$/.test(d) ? d : null;
}
const enZone = (cp: string) => { const n = Number(cp); return (n >= 1000 && n <= 1499) || (n >= 4000 && n <= 7999); };
const refus = (erreur: string, code = 400) => NextResponse.json({ ok: false, erreur }, { status: code });

export async function POST(req: Request) {
  const recuLe = new Date().toISOString();
  let b: Record<string, unknown>;
  try { b = (await req.json()) as Record<string, unknown>; } catch { return refus("corps"); }
  // Robots : champ piège rempli, ou formulaire envoyé trop vite (ou sans mesure de durée = appel direct à l'API).
  if (s(b.website)) return refus("refus");
  const duree = Number(b.dureeMs);
  if (!Number.isFinite(duree) || duree < DUREE_MIN_MS) return refus("rapide");

  const tel = telBelge(s(b.telephone, 40));
  const cp = s(b.codePostal, 4);
  const langue = b.langue === "nl" ? "nl" : "fr";
  const c = (b.consentement || {}) as Record<string, unknown>;
  const L = {
    prenom: s(b.prenom, 60), nom: s(b.nom, 60), email: s(b.email, 120), adresse: s(b.adresse, 120), commune: s(b.commune, 80), remarques: s(b.remarques, 900),
  };
  const erreurs: Record<string, string> = {};
  for (const [k, v] of Object.entries(L)) if (v.length < 2) erreurs[k] = "obligatoire";
  if (!/^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(L.email)) erreurs.email = "e-mail";
  if (!tel) erreurs.telephone = "téléphone";
  if (!/^\d{4}$/.test(cp)) erreurs.codePostal = "code postal"; else if (!enZone(cp)) erreurs.codePostal = "hors zone";
  // Consentement : case réellement cochée ET texte exact de la version annoncée (sinon rien n'est prouvable).
  const version = s(c.version, 40);
  const officiel = CONSENTEMENTS[version]?.[langue];
  if (c.accepte !== true || !officiel || String(c.texte ?? "") !== officiel) erreurs.consentement = "consentement";
  if (!/^\d{4,6}$/.test(s(b.typeId, 8))) erreurs.typeId = "catégorie";
  if (Object.keys(erreurs).length) return NextResponse.json({ ok: false, erreurs }, { status: 400 });

  const ip = req.headers.get("cf-connecting-ip") || (req.headers.get("x-forwarded-for") || "").split(",")[0].trim() || "";
  let page = s(b.page, 300);
  if (!page) { try { page = new URL(req.headers.get("referer") || "").pathname; } catch { /* inconnu */ } }
  const lead = {
    site: SITE, domaine: SITE, page, langue, besoin: s(b.besoin, 120), typeId: s(b.typeId, 8), extras: b.extras || {},
    ...L, telephone: tel, codePostal: cp, promoOptin: b.promoOptin === true, dureeMs: Math.round(duree),
    consentement: {
      accepte: true, texte: officiel, version, url: s(c.url, 300),
      horodatage: recuLe, horodatageServeur: recuLe, horodatageNavigateur: s(c.horodatage, 40),
      userAgent: s(req.headers.get("user-agent") || c.userAgent, 200), ip,
    },
  };
  const test = /^TEST\b/i.test(L.remarques);

  const env: Record<string, string | undefined> = (typeof process !== "undefined" && process.env) || {};
  // Relais : { id } si accepté ; { refus, code } s'il refuse (limite, données) ; null s'il est injoignable.
  let rel: { id?: string; refus?: string; code?: number } | null = null;
  if (env.RELAIS_URL && env.RELAIS_SECRET) {
    try {
      const r = await fetch(env.RELAIS_URL, { method: "POST", headers: { "content-type": "application/json", "x-relais-secret": env.RELAIS_SECRET }, body: JSON.stringify(lead), signal: AbortSignal.timeout(10000) });
      const j = (await r.json().catch(() => ({}))) as { ok?: boolean; id?: string; erreur?: string };
      if (r.ok && j.ok) rel = { id: j.id || "?" };
      else if (r.status >= 400 && r.status < 500 && r.status !== 401) rel = { refus: j.erreur || "refus", code: r.status };
    } catch { rel = null; }
  }
  if (rel?.id) return NextResponse.json({ ok: true, id: rel.id });
  if (rel?.refus) return refus(rel.refus, rel.code === 429 ? 429 : 400);
  if (test) return refus("transmission", 502);

  // Secours : relais injoignable → copie Make (Google Sheet) avec la preuve complète, à réinjecter dans le relais
  // (procédure : ~/leads-bruxelles/bobex/rgpd/procedure-secours-make.md). Jamais transmise au partenaire depuis la Sheet.
  try {
    const r = await fetch(env.WEBHOOK_URL || MAKE_WEBHOOK, {
      method: "POST", headers: { "Content-Type": "application/json" }, signal: AbortSignal.timeout(8000),
      body: JSON.stringify({
        site: SITE, name: `${L.prenom} ${L.nom}`, phone: tel, commune: `${cp} ${L.commune}`, email: L.email, service: lead.besoin, page, receivedAt: recuLe,
        destination: "bobex", relaisId: "relais injoignable",
        message: `[SECOURS relais injoignable : réinjecter dans le relais, ne pas transmettre à la main] ${lead.besoin} — ${L.adresse}, ${cp} ${L.commune} — ${L.remarques} — Consentement : OUI, version ${version}, ${recuLe} (heure serveur), IP ${ip}, page ${lead.consentement.url}`,
        consentPartner: "oui", consentText: officiel, consentUrl: lead.consentement.url, consentAt: recuLe, consentVersion: version, lead,
      }),
    });
    if (r.ok) return NextResponse.json({ ok: true, id: "secours" });
  } catch { /* rien */ }
  return refus("transmission", 502);
}
