"use client";
// Formulaire de demande de devis en 2 étapes (02/12/2026), commun aux 11 sites leadgen (source : ~/leads-bruxelles/bobex/kit/).
// Étape 1 : besoin, code postal (commune remplie seule), téléphone. Étape 2 : coordonnées obligatoires pour le devis,
// 2-3 questions de la catégorie, description, consentement (non pré-coché, obligatoire) + offres promotionnelles (facultatif).
// Envoi : POST /api/devis (route du site) → relais (copie cockpit + envoi au partenaire). Aucune copie Make / Google Sheet.
import { useEffect, useId, useMemo, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import CFG from "@/lib/bobex-site";
import { QUESTIONS, type Question } from "@/lib/bobex-questions";
import st from "./Devis.module.css";

type L = "fr" | "nl";
export const POLITIQUE_VERSION = "2026-12-02-v4"; // texte archivé : ~/leads-bruxelles/bobex/versions/<version>/
const T = {
  fr: {
    etape: (n: number) => `Étape ${n} sur 2`, besoin: "De quoi avez-vous besoin ?", cp: "Code postal", cpPh: "Ex. 1050", commune: "Commune",
    communeChoix: "Choisissez votre commune", tel: "Téléphone", telPh: "Ex. 0470 12 34 56", suivant: "Continuer vers l'étape 2",
    titre2: "Pour recevoir vos devis", prenom: "Prénom", prenomPh: "Ex. Marie", nom: "Nom", nomPh: "Ex. Dupont", email: "E-mail", emailPh: "Ex. marie.dupont@gmail.com",
    adresse: "Rue et numéro", adressePh: "Ex. Rue de la Loi 16", desc: "Décrivez votre demande en quelques mots", descPh: "Ex. Taches noires au plafond de la salle de bain depuis cet hiver.",
    retour: "‹ Retour à l'étape 1", envoyer: "Envoyer ma demande de devis", envoi: "Envoi…", modifier: "modifier",
    consent: "J'accepte que ma demande soit transmise à Bobex.com NV, qui la transmet à des professionnels de ma région pour recevoir des devis.",
    politique: "Politique de confidentialité de Bobex", promo: "J'accepte de recevoir des offres promotionnelles de Bobex.com NV (facultatif).",
    r1: "Gratuit et sans engagement", r2: "Vos coordonnées servent seulement à votre demande de devis", r3: "Réponse par téléphone ou e-mail", r4: "Données protégées",
    rassure: "Un conseiller vous téléphone, en général sous 48 heures ouvrables, pour préciser votre demande, puis des professionnels de votre région vous contactent pour un devis gratuit et sans engagement.",
    err: {
      besoin: "Choisissez une réponse ci-dessus.", cp: "Le code postal a 4 chiffres. Exemple : 1050.", zone: "Nous couvrons seulement Bruxelles et la Wallonie.",
      commune: "Il manque le nom de votre commune.", tel: "Il manque des chiffres au numéro de téléphone. Exemple : 0470 12 34 56.", prenom: "Il manque votre prénom.", nom: "Il manque votre nom de famille.",
      email: "L'adresse e-mail est incomplète. Elle doit contenir @ et un point. Exemple : marie.dupont@gmail.com.", adresse: "Il manque votre rue et votre numéro.", adresseNum: "Il manque le numéro de la maison.", desc: "Écrivez au moins une phrase courte (10 lettres minimum).",
      consent: "Cochez cette case : sans votre accord, nous ne pouvons pas envoyer votre demande.", q: "Choisissez une réponse. Si vous hésitez, prenez « Je ne sais pas ».", q2: "Choisissez une réponse.", telVide: "Il manque votre numéro de téléphone. Exemple : 0470 12 34 56.", serveur: "L'envoi n'a pas marché. Rien n'est effacé : appuyez à nouveau sur le bouton dans un instant.", limite: "Nous avons déjà reçu plusieurs demandes avec ce numéro. Inutile de recommencer : un conseiller vous téléphone.", plafond: "Trop de demandes sont parties aujourd'hui depuis cette connexion internet : celle-ci n'a pas été enregistrée. Rien n'est effacé : réessayez demain, ou depuis une autre connexion (par exemple les données mobiles de votre téléphone).",
    },
    aide: { cp: "Exemple : 1050 (4 chiffres)", tel: "Exemple : 0470 12 34 56", email: "Exemple : marie.dupont@gmail.com", adresse: "Exemple : Rue de la Loi 16", desc: "Exemple : Taches noires au plafond de la salle de bain." },
    suggestion: "Vouliez-vous dire", merciT: "Merci. Votre demande est bien envoyée.", merci: [
      "Un conseiller vous téléphone, en général sous 48 heures ouvrables. Il vérifie votre demande avec vous.",
      "Ensuite, des professionnels de votre région vous contactent pour un devis.",
      "Vous comparez les devis. C'est gratuit et sans engagement.",
    ], merciTel: "Important : pensez à décrocher, même si le numéro est inconnu. Sans cet appel, votre demande ne peut pas être transmise.",
  },
  nl: {
    etape: (n: number) => `Stap ${n} van 2`, besoin: "Wat heeft u nodig?", cp: "Postcode", cpPh: "Bv. 1050", commune: "Gemeente",
    communeChoix: "Kies uw gemeente", tel: "Telefoon", telPh: "Bv. 0470 12 34 56", suivant: "Verder naar stap 2",
    titre2: "Om uw offertes te ontvangen", prenom: "Voornaam", prenomPh: "Bv. Marie", nom: "Naam", nomPh: "Bv. Peeters", email: "E-mail", emailPh: "Bv. marie.peeters@gmail.com",
    adresse: "Straat en huisnummer", adressePh: "Bv. Wetstraat 16", desc: "Beschrijf uw aanvraag in enkele woorden", descPh: "Bv. Zwarte vlekken op het plafond van de badkamer.",
    retour: "‹ Terug naar stap 1", envoyer: "Mijn offerteaanvraag versturen", envoi: "Verzenden…", modifier: "wijzigen",
    consent: "Ik ga ermee akkoord dat mijn aanvraag wordt doorgegeven aan Bobex.com NV, die ze doorstuurt naar vakmensen uit mijn regio om offertes te ontvangen.",
    politique: "Privacybeleid van Bobex", promo: "Ik wil promotionele aanbiedingen van Bobex.com NV ontvangen (optioneel).",
    r1: "Gratis en vrijblijvend", r2: "Uw gegevens dienen enkel voor uw offerteaanvraag", r3: "Antwoord per telefoon of e-mail", r4: "Beschermde gegevens",
    rassure: "Een adviseur belt u, meestal binnen 48 werkuren, om uw aanvraag te verduidelijken, daarna nemen vakmensen uit uw regio contact op voor een gratis en vrijblijvende offerte.",
    err: {
      besoin: "Kies hierboven een antwoord.", cp: "De postcode heeft 4 cijfers. Voorbeeld: 1050.", zone: "Wij werken enkel in Brussel en Wallonië.",
      commune: "De naam van uw gemeente ontbreekt.", tel: "Er ontbreken cijfers in het telefoonnummer. Voorbeeld: 0470 12 34 56.", prenom: "Uw voornaam ontbreekt.", nom: "Uw familienaam ontbreekt.",
      email: "Het e-mailadres is onvolledig. Het moet @ en een punt bevatten. Voorbeeld: marie.peeters@gmail.com.", adresse: "Uw straat en huisnummer ontbreken.", adresseNum: "Het huisnummer ontbreekt.", desc: "Schrijf minstens één korte zin (minimum 10 letters).",
      consent: "Vink dit vakje aan: zonder uw akkoord kunnen wij uw aanvraag niet versturen.", q: "Kies een antwoord. Twijfelt u, kies dan « Ik weet het niet ».", q2: "Kies een antwoord.", telVide: "Uw telefoonnummer ontbreekt. Voorbeeld: 0470 12 34 56.", serveur: "Verzenden is niet gelukt. Er is niets gewist: druk zo dadelijk opnieuw op de knop.", limite: "Wij ontvingen al meerdere aanvragen met dit nummer. U hoeft niet opnieuw te beginnen: een adviseur belt u.", plafond: "Vandaag werden te veel aanvragen verstuurd via deze internetverbinding: deze aanvraag is niet geregistreerd. Er is niets gewist: probeer het morgen opnieuw, of via een andere verbinding (bijvoorbeeld de mobiele data van uw telefoon).",
    },
    aide: { cp: "Voorbeeld: 1050 (4 cijfers)", tel: "Voorbeeld: 0470 12 34 56", email: "Voorbeeld: marie.peeters@gmail.com", adresse: "Voorbeeld: Wetstraat 16", desc: "Voorbeeld: Zwarte vlekken op het plafond van de badkamer." },
    suggestion: "Bedoelde u", merciT: "Bedankt. Uw aanvraag is verstuurd.", merci: [
      "Een adviseur belt u, meestal binnen 48 werkuren. Hij controleert uw aanvraag met u.",
      "Daarna nemen vakmensen uit uw regio contact op voor een offerte.",
      "U vergelijkt de offertes. Gratis en vrijblijvend.",
    ], merciTel: "Belangrijk: neem op, ook als u het nummer niet kent. Zonder dit gesprek kan uw aanvraag niet worden doorgegeven.",
  },
};

// Téléphone belge : accepte +32, 0032, espaces, points ; renvoie le format national 0xxxxxxxx ou null.
export function telBelge(t: string): string | null {
  let d = (t || "").replace(/[^\d+]/g, "");
  if (d.startsWith("+32")) d = "0" + d.slice(3); else if (d.startsWith("0032")) d = "0" + d.slice(4); else if (/^32\d{8,9}$/.test(d)) d = "0" + d.slice(2);
  if (/^[1-9]\d{7,8}$/.test(d)) d = "0" + d;
  return /^0\d{8,9}$/.test(d) ? d : null;
}
const enZone = (cp: string) => { const n = Number(cp); return (n >= 1000 && n <= 1499) || (n >= 4000 && n <= 7999); };
const emailOk = (e: string) => /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(e.trim());
const FAUTES: Record<string, string> = {
  "gmial.com": "gmail.com", "gmai.com": "gmail.com", "gmal.com": "gmail.com", "gmail.co": "gmail.com", "gmail.fr": "gmail.com", "gamil.com": "gmail.com", "gnail.com": "gmail.com", "gmail.con": "gmail.com", "gmail.be": "gmail.com",
  "hotmial.com": "hotmail.com", "hotmal.com": "hotmail.com", "hotmail.co": "hotmail.com", "hotmai.com": "hotmail.com", "hotmail.con": "hotmail.com", "hotmial.fr": "hotmail.fr", "hotmal.fr": "hotmail.fr",
  "outlok.com": "outlook.com", "outloo.com": "outlook.com", "outlook.co": "outlook.com", "outlok.be": "outlook.be", "outllok.com": "outlook.com",
  "yaho.fr": "yahoo.fr", "yahou.fr": "yahoo.fr", "yahoo.co": "yahoo.com", "yaoo.fr": "yahoo.fr", "skynet.de": "skynet.be", "telenet.de": "telenet.be", "telnet.be": "telenet.be",
  "live.fr.": "live.fr", "icloud.co": "icloud.com", "iclod.com": "icloud.com", "proximus.de": "proximus.be",
};
const suggestion = (e: string) => { const m = e.trim().toLowerCase().match(/^([^@\s]+)@([^@\s]+)$/); return m && FAUTES[m[2]] ? `${m[1]}@${FAUTES[m[2]]}` : null; };
let CP_CACHE: Record<string, string[]> | null = null;
const CLE = "devis-bobex-v1";

type Etat = { etape: 1 | 2 | 3; besoin: string; cp: string; commune: string; tel: string; prenom: string; nom: string; email: string; adresse: string; desc: string; rep: Record<string, string[]>; consent: boolean; promo: boolean };
const VIDE: Etat = { etape: 1, besoin: "", cp: "", commune: "", tel: "", prenom: "", nom: "", email: "", adresse: "", desc: "", rep: {}, consent: false, promo: false };

declare global { interface Window { umami?: { track: (e: string, d?: Record<string, unknown>) => void } } }
const suivi = (e: string, d?: Record<string, unknown>) => { try { window.umami?.track(e, d); } catch { /* rien */ } };
const Icone = () => (<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" focusable="false"><path fill="currentColor" d="M12 2 1 21h22L12 2Zm0 5 7.5 12h-15L12 7Zm-1 3v4h2v-4h-2Zm0 5v2h2v-2h-2Z" /></svg>);

// secours = formulaire posé en bas de chaque page par le layout : il s'efface si la page a déjà son propre formulaire.
export default function DevisBobex({ locale, compact = false, id, secours = false }: { locale?: string; compact?: boolean; id?: string; secours?: boolean }) {
  const chemin = usePathname();
  const lang: L = locale === "nl" || locale === "fr" ? locale : /^\/nl(\/|$)/.test(chemin || "") ? "nl" : "fr";
  const t = T[lang];
  const [s, setS] = useState<Etat>(VIDE);
  const [vu, setVu] = useState<Record<string, boolean>>({});
  const [communes, setCommunes] = useState<string[]>([]);
  const [envoi, setEnvoi] = useState(false);
  const [errServeur, setErrServeur] = useState("");
  // Formulaire de secours : absent du HTML servi (sinon 2 formulaires dans les pages qui ont déjà le leur) ; affiché
  // après chargement seulement si la page n'a pas d'autre formulaire visible (vérifié à chaque changement de page).
  const [cache, setCache] = useState(secours);
  const racine = useRef<HTMLDivElement>(null);
  const charge = useRef(false);
  const debut = useRef(0); // heure d'affichage du formulaire : un envoi en moins de 4 s est refusé (robots)
  const rid = useId().replace(/[^a-zA-Z0-9]/g, "");
  const uid = id || "dv" + rid;

  useEffect(() => {
    try { const g = JSON.parse(sessionStorage.getItem(CLE) || "null"); if (g && typeof g === "object") setS({ ...VIDE, ...g, etape: g.etape === 3 ? 1 : g.etape, consent: false }); } catch { /* rien */ }
    charge.current = true;
    debut.current = Date.now();
  }, [locale, secours]);
  useEffect(() => {
    if (!secours) return;
    const autre = Array.from(document.querySelectorAll<HTMLElement>("[data-devis]")).some((el) => el !== racine.current && el.offsetParent !== null);
    setCache(autre);
    if (!autre) debut.current = Date.now();
  }, [secours, chemin]);
  useEffect(() => { if (charge.current) try { sessionStorage.setItem(CLE, JSON.stringify({ ...s, consent: false })); } catch { /* rien */ } }, [s]);

  const besoin = CFG.besoins.find((b) => b.id === s.besoin);
  const typeId = besoin?.typeId || CFG.besoins[0].typeId;
  const questions: Question[] = useMemo(() => (QUESTIONS[typeId] || []).filter((q) => !(besoin?.preset && q.champ in besoin.preset)), [typeId, besoin]);
  const maj = (p: Partial<Etat>) => setS((x) => ({ ...x, ...p }));

  // Code postal → commune(s) (fichier public/bobex-cp.json, chargé seulement quand on tape un code postal).
  useEffect(() => {
    if (!/^\d{4}$/.test(s.cp)) { setCommunes([]); return; }
    let fini = false;
    (CP_CACHE ? Promise.resolve(CP_CACHE) : fetch("/bobex-cp.json").then((r) => r.json()).then((j) => (CP_CACHE = j))).then((j) => {
      if (fini) return;
      const l = (j && j[s.cp]) || [];
      setCommunes(l);
      if (l.length === 1) maj({ commune: l[0] });
      else if (l.length > 1 && !l.includes(s.commune)) maj({ commune: "" });
    }).catch(() => setCommunes([]));
    return () => { fini = true; };
  }, [s.cp]); // eslint-disable-line react-hooks/exhaustive-deps

  const e1: Record<string, string> = {
    besoin: !s.besoin ? t.err.besoin : "",
    cp: !/^\d{4}$/.test(s.cp) ? t.err.cp : !enZone(s.cp) ? t.err.zone : "",
    commune: /^\d{4}$/.test(s.cp) && enZone(s.cp) && s.commune.trim().length < 2 ? t.err.commune : "",
    tel: !s.tel.trim() ? t.err.telVide : !telBelge(s.tel) ? t.err.tel : "",
  };
  const repDe = (q: Question) => s.rep[q.champ] ?? (q.def ? [q.def] : []);
  const e2: Record<string, string> = {
    prenom: s.prenom.trim().length < 2 ? t.err.prenom : "", nom: s.nom.trim().length < 2 ? t.err.nom : "",
    email: !emailOk(s.email) ? t.err.email : "", adresse: s.adresse.trim().length < 4 ? t.err.adresse : !/\d/.test(s.adresse) ? t.err.adresseNum : "",
  };
  for (const q of questions) e2["q_" + q.champ] = repDe(q).length ? "" : q.def ? t.err.q : t.err.q2;
  e2.desc = s.desc.trim().length < 10 ? t.err.desc : "";
  e2.consent = !s.consent ? t.err.consent : "";
  const err = { ...e1, ...e2 };
  const errId = (k: string) => `${uid}-${k}-err`;
  const montre = (k: string) => (vu[k] && err[k] ? <p className={st.err} id={errId(k)}><Icone /> <span>{err[k]}</span></p> : null);
  const aide = (k: keyof typeof t.aide) => <p className={st.aide} id={`${uid}-${k}-aide`}>{t.aide[k]}</p>;
  const attrs = (k: string, avecAide = false) => ({
    id: `${uid}-${k}`, "aria-invalid": vu[k] && err[k] ? true : undefined,
    "aria-describedby": [avecAide ? `${uid}-${k}-aide` : "", vu[k] && err[k] ? errId(k) : ""].filter(Boolean).join(" ") || undefined,
    className: vu[k] && err[k] ? st.bad : undefined, onBlur: () => setVu((v) => ({ ...v, [k]: true })),
  });
  const haut = () => racine.current?.scrollIntoView({ block: "start" });
  // Va à la première erreur : la place au centre de l'écran et y met le curseur.
  const allerErreur = (cles: string[]) => {
    const k = cles.find((x) => err[x]); if (!k) return;
    setTimeout(() => {
      const bloc = racine.current?.querySelector<HTMLElement>(`[data-k="${k}"]`);
      bloc?.scrollIntoView({ block: "center" });
      bloc?.querySelector<HTMLElement>("input, textarea, button")?.focus({ preventScroll: true });
    }, 20);
  };

  function etape2() {
    const cles = Object.keys(e1);
    setVu((v) => ({ ...v, ...Object.fromEntries(cles.map((k) => [k, true])) }));
    if (cles.some((k) => e1[k])) return allerErreur(cles);
    maj({ etape: 2 }); suivi("devis-etape-2", { besoin: s.besoin });
    setTimeout(() => { haut(); racine.current?.querySelector<HTMLElement>("h2, [data-titre]")?.focus({ preventScroll: true }); }, 30);
  }
  async function envoyer() {
    const cles = Object.keys(e2);
    setVu((v) => ({ ...v, ...Object.fromEntries(cles.map((k) => [k, true])) }));
    if (Object.values(e1).some(Boolean)) { maj({ etape: 1 }); return; }
    if (cles.some((k) => e2[k])) return allerErreur(cles);
    setEnvoi(true); setErrServeur("");
    const extras: Record<string, string[]> = { ...(besoin?.preset || {}) } as Record<string, string[]>;
    for (const q of questions) extras[q.champ] = repDe(q);
    try {
      const r = await fetch("/api/devis", {
        method: "POST", headers: { "content-type": "application/json" },
        body: JSON.stringify({
          langue: lang, besoin: besoin ? besoin[lang] : "", typeId, extras, codePostal: s.cp, commune: s.commune.trim(), telephone: s.tel,
          prenom: s.prenom.trim(), nom: s.nom.trim(), email: s.email.trim(), adresse: s.adresse.trim(), remarques: s.desc.trim().slice(0, 900),
          promoOptin: s.promo, page: location.pathname, dureeMs: Date.now() - (debut.current || Date.now()), website: (racine.current?.querySelector<HTMLInputElement>("input[name=website]")?.value || ""),
          consentement: { accepte: s.consent, texte: t.consent, version: POLITIQUE_VERSION, url: location.href, horodatage: new Date().toISOString(), userAgent: navigator.userAgent.slice(0, 200) },
        }),
      });
      const j = await r.json().catch(() => ({}));
      if (r.status === 429) { setErrServeur(j.erreur === "plafond" ? t.err.plafond : t.err.limite); return; }
      if (!r.ok || !j.ok) throw new Error("ko");
      suivi("devis-envoye", { besoin: s.besoin }); sessionStorage.removeItem(CLE);
      setS({ ...VIDE, etape: 3 }); setVu({});
      setTimeout(() => { haut(); racine.current?.querySelector<HTMLElement>("[data-titre]")?.focus({ preventScroll: true }); }, 30);
    } catch { setErrServeur(t.err.serveur); } finally { setEnvoi(false); }
  }

  if (cache) return null;
  const bar = (n: number) => (
    <div className={st.prog}><p className={st.etape}>{t.etape(n)}</p><div className={st.track} aria-hidden="true"><div style={{ width: n === 1 ? "50%" : "100%" }} /></div></div>
  );
  const rassure = (
    <ul className={st.rass}>
      <li><span aria-hidden="true">✓</span> {t.r1}</li><li><span aria-hidden="true">✓</span> {t.r2}</li><li><span aria-hidden="true">✓</span> {t.r3}</li>
      <li><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false"><path fill="currentColor" d="M12 2a5 5 0 0 0-5 5v3H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8a2 2 0 0 0-2-2h-1V7a5 5 0 0 0-5-5Zm-3 8V7a3 3 0 1 1 6 0v3H9Z" /></svg> {t.r4}</li>
    </ul>
  );
  const champ = (k: "prenom" | "nom" | "adresse", label: string, extra: Record<string, string>, avecAide = false) => (
    <div className={st.f} data-k={k}>
      <label htmlFor={`${uid}-${k}`}>{label}</label>
      {avecAide ? aide(k as "adresse") : null}
      <input {...attrs(k, avecAide)} value={s[k]} onChange={(e) => maj({ [k]: e.target.value } as Partial<Etat>)} {...extra} />
      {montre(k)}
    </div>
  );
  const cartes = (k: string, legend: string, items: { v: string; l: string }[], estOn: (v: string) => boolean, choisir: (v: string) => void) => (
    <fieldset className={st.f} data-k={k} aria-describedby={vu[k] && err[k] ? errId(k) : undefined}>
      <legend>{legend}</legend>
      <div className={st.cards}>
        {items.map((c) => (
          <button type="button" key={c.v} aria-pressed={estOn(c.v)} className={estOn(c.v) ? st.on : ""} onClick={() => choisir(c.v)}>
            <span className={st.rond} aria-hidden="true" />{c.l}
          </button>
        ))}
      </div>
      {montre(k)}
    </fieldset>
  );
  const sug = suggestion(s.email);

  return (
    <div ref={racine} id={secours ? "devis" : undefined} data-devis="" className={`${st.box} ${compact ? st.compact : ""} ${secours ? st.secours : ""}`} style={{ ["--bx-a" as string]: CFG.accent }}>
      {s.etape === 3 ? (
        <div className={st.merci} role="status">
          <h2 className={st.h} tabIndex={-1} data-titre="">{t.merciT}</h2>
          <ol>{t.merci.map((m) => <li key={m}>{m}</li>)}</ol>
          <p className={st.note}><strong>{t.merciTel}</strong></p>
        </div>
      ) : s.etape === 1 ? (
        <form key="etape1" noValidate onSubmit={(e) => { e.preventDefault(); etape2(); }} aria-label={t.etape(1)}>
          {bar(1)}
          {cartes("besoin", t.besoin, CFG.besoins.map((b) => ({ v: b.id, l: b[lang] })), (v) => s.besoin === v, (v) => maj({ besoin: v }))}
          <div className={st.f} data-k="cp">
            <label htmlFor={`${uid}-cp`}>{t.cp}</label>
            {aide("cp")}
            <input {...attrs("cp", true)} inputMode="numeric" autoComplete="postal-code" maxLength={4} value={s.cp}
              onChange={(e) => maj({ cp: e.target.value.replace(/\D/g, "").slice(0, 4) })} />
            {montre("cp")}
          </div>
          {communes.length > 1 ? (
            cartes("commune", t.communeChoix, communes.map((c) => ({ v: c, l: c })), (v) => s.commune === v, (v) => maj({ commune: v }))
          ) : (
            <div className={st.f} data-k="commune">
              <label htmlFor={`${uid}-commune`}>{t.commune}</label>
              <input {...attrs("commune")} autoComplete="address-level2" value={s.commune} onChange={(e) => maj({ commune: e.target.value })} />
              {montre("commune")}
            </div>
          )}
          <div className={st.f} data-k="tel">
            <label htmlFor={`${uid}-tel`}>{t.tel}</label>
            {aide("tel")}
            <input {...attrs("tel", true)} type="tel" inputMode="tel" autoComplete="tel" value={s.tel} onChange={(e) => maj({ tel: e.target.value })} />
            {montre("tel")}
          </div>
          <button type="submit" className={st.go}>{t.suivant}</button>
          {rassure}
        </form>
      ) : (
        <form key="etape2" noValidate onSubmit={(e) => { e.preventDefault(); envoyer(); }} aria-label={t.etape(2)}>
          {bar(2)}
          <button type="button" className={st.retour} onClick={() => { maj({ etape: 1 }); setTimeout(haut, 30); }}>{t.retour}</button>
          <h2 className={st.h} tabIndex={-1} data-titre="">{t.titre2}</h2>
          <p className={st.recap}>{besoin?.[lang]} · {s.cp} {s.commune} · {s.tel}</p>
          {champ("prenom", t.prenom, { autoComplete: "given-name", autoCapitalize: "words" })}
          {champ("nom", t.nom, { autoComplete: "family-name", autoCapitalize: "words" })}
          <div className={st.f} data-k="email">
            <label htmlFor={`${uid}-email`}>{t.email}</label>
            {aide("email")}
            <input {...attrs("email", true)} type="email" inputMode="email" autoComplete="email" autoCapitalize="off" spellCheck={false}
              value={s.email} onChange={(e) => maj({ email: e.target.value })} />
            {sug ? <p className={st.sug}>{t.suggestion} <button type="button" className={st.lien} onClick={() => maj({ email: sug })}>{sug}</button> ?</p> : null}
            {montre("email")}
          </div>
          {champ("adresse", t.adresse, { autoComplete: "street-address" }, true)}
          {questions.map((q) => cartes("q_" + q.champ, q[lang], q.choix.map((c) => ({ v: c.v, l: c[lang] })), (v) => repDe(q).includes(v), (v) => {
            const cur = repDe(q), on = cur.includes(v);
            maj({ rep: { ...s.rep, [q.champ]: q.multi ? (on ? cur.filter((x) => x !== v) : [...cur, v]) : [v] } });
          }))}
          <div className={st.f} data-k="desc">
            <label htmlFor={`${uid}-desc`}>{t.desc}</label>
            {aide("desc")}
            <textarea {...attrs("desc", true)} rows={3} maxLength={900} value={s.desc} onChange={(e) => maj({ desc: e.target.value })} />
            {montre("desc")}
          </div>
          <div className={st.f} data-k="consent">
            <label className={st.check} htmlFor={`${uid}-consent`}>
              <input type="checkbox" id={`${uid}-consent`} checked={s.consent} onChange={(e) => maj({ consent: e.target.checked })}
                aria-invalid={vu.consent && err.consent ? true : undefined} aria-describedby={vu.consent && err.consent ? errId("consent") : undefined} />
              <span>{t.consent}</span>
            </label>
            <p className={st.liens}><a href={CFG.politiqueBobex[lang]} target="_blank" rel="noopener nofollow">{t.politique}</a> · <a href={CFG.viePrivee[lang]} target="_blank" rel="noopener">{lang === "nl" ? "Ons privacybeleid" : "Notre politique de confidentialité"}</a></p>
            {montre("consent")}
          </div>
          <label className={`${st.check} ${st.promo}`} htmlFor={`${uid}-promo`}>
            <input type="checkbox" id={`${uid}-promo`} checked={s.promo} onChange={(e) => maj({ promo: e.target.checked })} />
            <span>{t.promo}</span>
          </label>
          <input type="text" name="website" tabIndex={-1} autoComplete="off" className={st.hp} aria-hidden="true" />
          {errServeur ? <p className={st.err} role="alert"><Icone /> <span>{errServeur}</span></p> : null}
          <p className={st.note}>{t.rassure}</p>
          <button type="submit" className={st.go} disabled={envoi}>{envoi ? t.envoi : t.envoyer}</button>
          {rassure}
        </form>
      )}
    </div>
  );
}
