// Demandes de devis du formulaire en 2 étapes (DevisBobex) — 02/12/2026. Fichier commun aux 11 sites (source :
// ~/leads-bruxelles/bobex/kit/devis-route.ts ; seules les 2 constantes ci-dessous changent d'un site à l'autre).
// 1. vérifie les champs obligatoires, la zone (Bruxelles + Wallonie) et le consentement ;
// 2. envoie la demande au relais (copie dans le cockpit + transmission au partenaire de devis) : RELAIS_URL + RELAIS_SECRET
//    (secrets du worker Cloudflare, jamais dans le code) ;
// 3. envoie une copie de secours au webhook Make (Google Sheet), sauf pour les demandes de test.
// Réponse { ok: true, id } si au moins une des deux copies est arrivée.
import { NextResponse } from "next/server";

const SITE = "nettoyage-gouttieres-bruxelles.be";
const MAKE_WEBHOOK = "https://hook.eu1.make.com/9rl39iles3anfazn0o322yorpku1wwwj";

const s = (v: unknown, max = 200) => String(v ?? "").replace(/[\u0000-\u001f]+/g, " ").trim().slice(0, max);
function telBelge(t: string): string | null {
  let d = (t || "").replace(/[^\d+]/g, "");
  if (d.startsWith("+32")) d = "0" + d.slice(3); else if (d.startsWith("0032")) d = "0" + d.slice(4); else if (/^32\d{8,9}$/.test(d)) d = "0" + d.slice(2);
  if (/^[1-9]\d{7,8}$/.test(d)) d = "0" + d;
  return /^0\d{8,9}$/.test(d) ? d : null;
}
const enZone = (cp: string) => { const n = Number(cp); return (n >= 1000 && n <= 1499) || (n >= 4000 && n <= 7999); };

export async function POST(req: Request) {
  let b: Record<string, unknown>;
  try { b = (await req.json()) as Record<string, unknown>; } catch { return NextResponse.json({ ok: false, erreur: "corps" }, { status: 400 }); }
  if (s(b.website)) return NextResponse.json({ ok: true, id: "-" });

  const tel = telBelge(s(b.telephone, 40));
  const cp = s(b.codePostal, 4);
  const c = (b.consentement || {}) as Record<string, unknown>;
  const L = {
    prenom: s(b.prenom, 60), nom: s(b.nom, 60), email: s(b.email, 120), adresse: s(b.adresse, 120), commune: s(b.commune, 80), remarques: s(b.remarques, 900),
  };
  const erreurs: Record<string, string> = {};
  for (const [k, v] of Object.entries(L)) if (v.length < 2) erreurs[k] = "obligatoire";
  if (!/^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(L.email)) erreurs.email = "e-mail";
  if (!tel) erreurs.telephone = "téléphone";
  if (!/^\d{4}$/.test(cp)) erreurs.codePostal = "code postal"; else if (!enZone(cp)) erreurs.codePostal = "hors zone";
  if (c.accepte !== true || !s(c.texte) || !s(c.version)) erreurs.consentement = "consentement";
  if (!/^\d{4,6}$/.test(s(b.typeId, 8))) erreurs.typeId = "catégorie";
  if (Object.keys(erreurs).length) return NextResponse.json({ ok: false, erreurs }, { status: 400 });

  const ip = req.headers.get("cf-connecting-ip") || (req.headers.get("x-forwarded-for") || "").split(",")[0].trim() || "";
  let page = s(b.page, 300);
  if (!page) { try { page = new URL(req.headers.get("referer") || "").pathname; } catch { /* inconnu */ } }
  const lead = {
    site: SITE, domaine: SITE, page, langue: b.langue === "nl" ? "nl" : "fr", besoin: s(b.besoin, 120), typeId: s(b.typeId, 8), extras: b.extras || {},
    ...L, telephone: tel, codePostal: cp, promoOptin: b.promoOptin === true,
    consentement: { accepte: true, texte: s(c.texte, 600), version: s(c.version, 40), url: s(c.url, 300), horodatage: s(c.horodatage, 40) || new Date().toISOString(), userAgent: s(c.userAgent, 200), ip },
  };
  const test = /^TEST\b/i.test(L.remarques);

  const env: Record<string, string | undefined> = (typeof process !== "undefined" && process.env) || {};
  const relais = (async () => {
    if (!env.RELAIS_URL || !env.RELAIS_SECRET) return null;
    try {
      const r = await fetch(env.RELAIS_URL, { method: "POST", headers: { "content-type": "application/json", "x-relais-secret": env.RELAIS_SECRET }, body: JSON.stringify(lead), signal: AbortSignal.timeout(10000) });
      const j = (await r.json().catch(() => ({}))) as { ok?: boolean; id?: string };
      return r.ok && j.ok ? j.id || "?" : null;
    } catch { return null; }
  })();
  const make = (async (idRelais: Promise<string | null>) => {
    if (test) return false;
    const id = await idRelais;
    try {
      const r = await fetch(env.WEBHOOK_URL || MAKE_WEBHOOK, {
        method: "POST", headers: { "Content-Type": "application/json" }, signal: AbortSignal.timeout(8000),
        body: JSON.stringify({
          site: SITE, name: `${L.prenom} ${L.nom}`, phone: tel, commune: `${cp} ${L.commune}`, email: L.email, service: lead.besoin, page, receivedAt: new Date().toISOString(),
          destination: "bobex", relaisId: id || "relais injoignable",
          message: `[Devis partenaire ${id || "— relais injoignable, à transmettre à la main"}] ${lead.besoin} — ${L.adresse}, ${cp} ${L.commune} — ${L.remarques} — Consentement transmission : OUI (${lead.consentement.horodatage}, IP ${ip})`,
          consentPartner: "oui", consentText: lead.consentement.texte, consentUrl: lead.consentement.url, consentAt: lead.consentement.horodatage,
        }),
      });
      return r.ok;
    } catch { return false; }
  })(relais);
  const [id, okMake] = await Promise.all([relais, make]);
  if (!id && !okMake) return NextResponse.json({ ok: false, erreur: "transmission" }, { status: 502 });
  return NextResponse.json({ ok: true, id: id || "make" });
}
