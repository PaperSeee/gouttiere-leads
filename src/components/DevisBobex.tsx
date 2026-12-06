"use client";
// Formulaire de demande de devis en 2 étapes (02/12/2026, conversion 06/12/2026), commun aux 11 sites leadgen
// (source : ~/leads-bruxelles/bobex/kit/). Étape 1 : besoin, code postal (commune remplie seule), téléphone.
// Étape 2 : 2-3 questions de la catégorie (gros boutons, « Je ne sais pas »), coordonnées, description FACULTATIVE
// (phrases toutes faites), consentement (non pré-coché, obligatoire) + offres promotionnelles (facultatif).
// Remplit à la place du visiteur (06/12) : besoin, code postal, commune et certaines réponses déduits de l'adresse de la
// page (bobex-site.ts : mots, deduire) ; mémoire locale (localStorage, 30 jours, jamais envoyée, effacée après l'envoi) ;
// suggestions de rues du code postal (fichiers /rues/<cp>.json tirés de BeST Address, données ouvertes).
// Mesure Umami sans donnée personnelle : devis-debut, devis-etape-2, devis-erreur {champ}, devis-envoye, devis-abandon {etape}.
// Envoi : POST /api/devis (route du site) → relais (copie cockpit + envoi au partenaire). Aucune copie Make / Google Sheet.
// Mobile (06/12/2026 soir) : <DevisBobex haut compact /> posé sous le H1 + 1er paragraphe, affiché seulement < 768 px. Le
// pré-remplissage d'après l'adresse est calculé dès le rendu serveur (codes postaux importés, plus de fetch) : le formulaire
// arrive rempli, sans saut de mise en page. Le formulaire « secours » du bas devient alors un bouton qui remonte au formulaire.
import { useEffect, useId, useMemo, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import CFG from "@/lib/bobex-site";
import { QUESTIONS, PHRASES, type Question } from "@/lib/bobex-questions";
import CPS from "@/lib/bobex-cp.json";
import st from "./Devis.module.css";

type L = "fr" | "nl";
export const POLITIQUE_VERSION = "2026-12-02-v4"; // texte archivé : ~/leads-bruxelles/bobex/versions/<version>/
const EX_CP = CFG.site.includes("bruxelles") ? "1050" : "4000 ou 1050";
const EX_CP_NL = CFG.site.includes("bruxelles") ? "1050" : "4000 of 1050";
const T = {
  fr: {
    etape: (n: number) => `Étape ${n} sur 2`, besoin: "De quoi avez-vous besoin ?", cp: "Code postal", commune: "Commune",
    communeChoix: "Choisissez votre commune", tel: "Téléphone", suivant: "Continuer vers l'étape 2",
    titre2: "Pour recevoir vos devis", prenom: "Prénom", nom: "Nom", email: "E-mail",
    adresse: "Rue et numéro", desc: "Décrivez votre demande (facultatif)", descAide: "Touchez une phrase pour l'ajouter, ou écrivez vous-même.",
    retour: "‹ Retour à l'étape 1", envoyer: "Envoyer ma demande de devis", envoi: "Envoi…", modifier: "modifier",
    preRempli: "Nous avons déjà rempli ce que cette page nous apprend. Vous pouvez tout changer.",
    memoire: "Nous avons gardé ce que vous aviez déjà écrit sur cet appareil.", oublier: "Tout effacer",
    nsp: "Je ne sais pas", numero: "Ajoutez le numéro de la maison après le nom de la rue.",
    source: "Suggestions de rues : BeST Address, données ouvertes (SPW, CC BY 4.0 ; Région de Bruxelles-Capitale, CC0).",
    consent: "J'accepte que ma demande soit transmise à Bobex.com NV, qui la transmet à des professionnels de ma région pour recevoir des devis.",
    politique: "Politique de confidentialité de Bobex", promo: "J'accepte de recevoir des offres promotionnelles de Bobex.com NV (facultatif).",
    r1: "Gratuit et sans engagement", r2: "Vos coordonnées servent seulement à votre demande de devis", r3: "Réponse par téléphone ou e-mail", r4: "Données protégées",
    rassure: "Un conseiller vous téléphone, en général sous 48 heures ouvrables, pour préciser votre demande, puis des professionnels de votre région vous contactent pour un devis gratuit et sans engagement.",
    err: {
      besoin: "Choisissez une réponse ci-dessus.", cp: `Le code postal a 4 chiffres. Exemple : ${EX_CP}.`, zone: "Nous couvrons seulement Bruxelles et la Wallonie.",
      commune: "Il manque le nom de votre commune.", tel: "Il manque des chiffres au numéro de téléphone. Exemple : 0470 12 34 56.", prenom: "Il manque votre prénom.", nom: "Il manque votre nom de famille.",
      email: "L'adresse e-mail est incomplète. Elle doit contenir @ et un point. Exemple : marie.dupont@gmail.com.", adresse: "Il manque votre rue et votre numéro.", adresseNum: "Il manque le numéro de la maison.",
      consent: "Cochez cette case : sans votre accord, nous ne pouvons pas envoyer votre demande.", q: "Choisissez une réponse. Si vous hésitez, prenez « Je ne sais pas ».", q2: "Choisissez une réponse.", telVide: "Il manque votre numéro de téléphone. Exemple : 0470 12 34 56.", serveur: "L'envoi n'a pas marché. Rien n'est effacé : appuyez à nouveau sur le bouton dans un instant.", limite: "Nous avons déjà reçu plusieurs demandes avec ce numéro. Inutile de recommencer : un conseiller vous téléphone.", plafond: "Trop de demandes sont parties aujourd'hui depuis cette connexion internet : celle-ci n'a pas été enregistrée. Rien n'est effacé : réessayez demain, ou depuis une autre connexion (par exemple les données mobiles de votre téléphone).",
    },
    aide: { cp: `Exemple : ${EX_CP} (4 chiffres)`, tel: "Exemple : 0470 12 34 56", email: "Exemple : marie.dupont@gmail.com", adresse: "Exemple : Rue de la Loi 16", desc: "" },
    suggestion: "Vouliez-vous dire", merciT: "Merci. Votre demande est bien envoyée.", merci: [
      "Un conseiller vous téléphone, en général sous 48 heures ouvrables. Il vérifie votre demande avec vous.",
      "Ensuite, des professionnels de votre région vous contactent pour un devis.",
      "Vous comparez les devis. C'est gratuit et sans engagement.",
    ], merciTel: "Important : pensez à décrocher, même si le numéro est inconnu. Sans cet appel, votre demande ne peut pas être transmise.",
  },
  nl: {
    etape: (n: number) => `Stap ${n} van 2`, besoin: "Wat heeft u nodig?", cp: "Postcode", commune: "Gemeente",
    communeChoix: "Kies uw gemeente", tel: "Telefoon", suivant: "Verder naar stap 2",
    titre2: "Om uw offertes te ontvangen", prenom: "Voornaam", nom: "Naam", email: "E-mail",
    adresse: "Straat en huisnummer", desc: "Beschrijf uw aanvraag (optioneel)", descAide: "Tik op een zin om hem toe te voegen, of schrijf zelf.",
    retour: "‹ Terug naar stap 1", envoyer: "Mijn offerteaanvraag versturen", envoi: "Verzenden…", modifier: "wijzigen",
    preRempli: "We hebben al ingevuld wat deze pagina ons vertelt. U kunt alles wijzigen.",
    memoire: "We hebben bewaard wat u al had ingevuld op dit toestel.", oublier: "Alles wissen",
    nsp: "Ik weet het niet", numero: "Voeg het huisnummer toe na de straatnaam.",
    source: "Straatsuggesties: BeST Address, open data (SPW, CC BY 4.0; Brussels Hoofdstedelijk Gewest, CC0).",
    consent: "Ik ga ermee akkoord dat mijn aanvraag wordt doorgegeven aan Bobex.com NV, die ze doorstuurt naar vakmensen uit mijn regio om offertes te ontvangen.",
    politique: "Privacybeleid van Bobex", promo: "Ik wil promotionele aanbiedingen van Bobex.com NV ontvangen (optioneel).",
    r1: "Gratis en vrijblijvend", r2: "Uw gegevens dienen enkel voor uw offerteaanvraag", r3: "Antwoord per telefoon of e-mail", r4: "Beschermde gegevens",
    rassure: "Een adviseur belt u, meestal binnen 48 werkuren, om uw aanvraag te verduidelijken, daarna nemen vakmensen uit uw regio contact op voor een gratis en vrijblijvende offerte.",
    err: {
      besoin: "Kies hierboven een antwoord.", cp: `De postcode heeft 4 cijfers. Voorbeeld: ${EX_CP_NL}.`, zone: "Wij werken enkel in Brussel en Wallonië.",
      commune: "De naam van uw gemeente ontbreekt.", tel: "Er ontbreken cijfers in het telefoonnummer. Voorbeeld: 0470 12 34 56.", prenom: "Uw voornaam ontbreekt.", nom: "Uw familienaam ontbreekt.",
      email: "Het e-mailadres is onvolledig. Het moet @ en een punt bevatten. Voorbeeld: marie.peeters@gmail.com.", adresse: "Uw straat en huisnummer ontbreken.", adresseNum: "Het huisnummer ontbreekt.",
      consent: "Vink dit vakje aan: zonder uw akkoord kunnen wij uw aanvraag niet versturen.", q: "Kies een antwoord. Twijfelt u, kies dan « Ik weet het niet ».", q2: "Kies een antwoord.", telVide: "Uw telefoonnummer ontbreekt. Voorbeeld: 0470 12 34 56.", serveur: "Verzenden is niet gelukt. Er is niets gewist: druk zo dadelijk opnieuw op de knop.", limite: "Wij ontvingen al meerdere aanvragen met dit nummer. U hoeft niet opnieuw te beginnen: een adviseur belt u.", plafond: "Vandaag werden te veel aanvragen verstuurd via deze internetverbinding: deze aanvraag is niet geregistreerd. Er is niets gewist: probeer het morgen opnieuw, of via een andere verbinding (bijvoorbeeld de mobiele data van uw telefoon).",
    },
    aide: { cp: `Voorbeeld: ${EX_CP_NL} (4 cijfers)`, tel: "Voorbeeld: 0470 12 34 56", email: "Voorbeeld: marie.peeters@gmail.com", adresse: "Voorbeeld: Wetstraat 16", desc: "" },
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
// Codes postaux → communes (bpost), dans le code : le pré-remplissage est connu dès le rendu serveur (pas de saut de page).
const CP_TOUS = CPS as Record<string, string[]>;
const CLE = "devis-memoire-v2"; // localStorage, sur l'appareil du visiteur seulement (rien n'est envoyé avant le clic « Envoyer »)
const MEMOIRE_MS = 30 * 24 * 3600 * 1000;
const NSP = "nsp"; // « Je ne sais pas » ajouté par le formulaire : jamais envoyé au partenaire (le relais ne garde que des numéros)

type Etat = { etape: 1 | 2 | 3; besoin: string; cp: string; commune: string; tel: string; prenom: string; nom: string; email: string; adresse: string; desc: string; rep: Record<string, string[]>; consent: boolean; promo: boolean };
const VIDE: Etat = { etape: 1, besoin: "", cp: "", commune: "", tel: "", prenom: "", nom: "", email: "", adresse: "", desc: "", rep: {}, consent: false, promo: false };
const GARDES = ["besoin", "cp", "commune", "tel", "prenom", "nom", "email", "adresse", "desc", "rep", "promo"] as const;

declare global { interface Window { umami?: { track: (e: string, d?: Record<string, unknown>) => void } } }
// Mesure : uniquement des noms d'étapes et de champs, JAMAIS ce que la personne a tapé.
const suivi = (e: string, d?: Record<string, unknown>) => { try { window.umami?.track(e, d); } catch { /* rien */ } };
const Icone = () => (<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" focusable="false"><path fill="currentColor" d="M12 2 1 21h22L12 2Zm0 5 7.5 12h-15L12 7Zm-1 3v4h2v-4h-2Zm0 5v2h2v-2h-2Z" /></svg>);

// ---- Ce que l'adresse de la page nous apprend (commune, besoin, réponses) ----
const norm = (p: string) => { let x = p || ""; try { x = decodeURIComponent(x); } catch { /* tel quel */ } return x.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, ""); };
const slug = (s: string) => norm(s).replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
// Mot trouvé en début de morceau d'adresse (« /fr/traitement-moisissures » contient « moisissure », pas « excavation » → « cave »).
const contient = (chemin: string, mot: string) => new RegExp(`(^|[/-])${mot.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}`).test(chemin);
// Noms néerlandais et formes courtes des adresses des sites → code postal | commune (nom bpost du fichier bobex-cp.json).
const ALIAS: Record<string, string> = {
  "bruxelles-ville": "1000|Bruxelles", "brussel-stad": "1000|Bruxelles", molenbeek: "1080|Molenbeek-Saint-Jean", "sint-jans-molenbeek": "1080|Molenbeek-Saint-Jean",
  "saint-josse": "1210|Saint-Josse-Ten-Noode", "sint-joost-ten-node": "1210|Saint-Josse-Ten-Noode", "ottignies-lln": "1340|Ottignies-Louvain-la-Neuve",
  "ottignies-louvain-la-neuve": "1340|Ottignies-Louvain-la-Neuve", elsene: "1050|Ixelles", schaarbeek: "1030|Schaerbeek", ukkel: "1180|Uccle",
  "sint-lambrechts-woluwe": "1200|Woluwe-Saint-Lambert", "sint-pieters-woluwe": "1150|Woluwe-Saint-Pierre", "sint-gillis": "1060|Saint-Gilles", vorst: "1190|Forest",
  "watermaal-bosvoorde": "1170|Watermael-Boitsfort", oudergem: "1160|Auderghem", "sint-agatha-berchem": "1082|Berchem-Sainte-Agathe", laken: "1020|Laeken",
  eigenbrakel: "1420|Braine-l'Alleud", terhulpen: "1310|La Hulpe", luik: "4000|Liège", bergen: "7000|Mons", namen: "5000|Namur", doornik: "7500|Tournai",
  waver: "1300|Wavre", nijvel: "1400|Nivelles", aarlen: "6700|Arlon", hoei: "4500|Huy",
};
const GENERIQUES = new Set(["bruxelles", "brussel", "wallonie", "belgique", "belgie", "region-bruxelles-capitale", "brussels-hoofdstedelijk-gewest", "brabant-wallon", "waals-brabant"]);
let INDEX: Record<string, { cp: string; nom: string; principal: boolean }> | null = null;
function lieuDe(chemin: string, cps: Record<string, string[]>): { cp: string; commune: string } | null {
  const segs = norm(chemin).split("/").filter(Boolean);
  if (!segs.length || segs.some((x) => ["blog", "conseils", "advies"].includes(x))) return null;
  if (!INDEX) {
    INDEX = {};
    for (const [cp, noms] of Object.entries(cps)) noms.forEach((n, i) => { const k = slug(n); if (!INDEX![k] || (i === 0 && !INDEX![k].principal)) INDEX![k] = { cp, nom: n, principal: i === 0 }; });
  }
  const dernier = segs[segs.length - 1], parent = segs[segs.length - 2] || "";
  const voir = (k: string, exact: boolean): { cp: string; commune: string } | null => {
    if (ALIAS[k]) { const [cp, commune] = ALIAS[k].split("|"); return { cp, commune }; }
    if (GENERIQUES.has(k)) return exact && k === "bruxelles" && (parent === "communes" || parent === "gemeenten") ? { cp: "1000", commune: "Bruxelles" } : null;
    const e = INDEX![k];
    if (!e || (!exact && (k.length < 4 || !e.principal))) return null;
    return { cp: e.cp, commune: e.nom };
  };
  const r = voir(dernier, true); if (r) return r;
  const morceaux = dernier.split("-");
  for (let i = 1; i < morceaux.length; i++) { const x = voir(morceaux.slice(i).join("-"), false); if (x) return x; }
  return null;
}
function besoinDe(chemin: string): { besoin: string; rep: Record<string, string[]> } {
  const c = norm(chemin);
  const b = CFG.besoins.find((x) => (x.mots || []).some((m) => contient(c, m)));
  const rep: Record<string, string[]> = {};
  for (const r of CFG.deduire || []) if (r.mots.some((m) => contient(c, m))) for (const [k, v] of Object.entries(r.rep)) if (!rep[k]) rep[k] = v;
  return { besoin: b?.id || "", rep };
}
// État de départ d'après la page seule (identique côté serveur et navigateur) ; la mémoire locale est lue ensuite.
function depart(chemin: string, cpPage?: string, besoinPage?: string): { s: Etat; pre: boolean } {
  const s: Etat = { ...VIDE };
  let pre = false;
  const d = besoinDe(chemin);
  const bp = besoinPage && CFG.besoins.some((b) => b.id === besoinPage) ? besoinPage : d.besoin;
  if (bp) { s.besoin = bp; pre = true; }
  if (Object.keys(d.rep).length) { s.rep = { ...d.rep }; pre = true; }
  const viaProp = cpPage && /^\d{4}$/.test(cpPage) ? cpPage : "";
  const l = viaProp ? { cp: viaProp, commune: (CP_TOUS[viaProp] || [])[0] || "" } : lieuDe(chemin, CP_TOUS);
  if (l && enZone(l.cp)) { s.cp = l.cp; s.commune = l.commune; pre = true; }
  return { s, pre };
}

// secours = formulaire posé en bas de chaque page par le layout : si la page a déjà un formulaire visible, il laisse la place à
// un bouton « Demander mes devis » (mobile) qui remonte à ce formulaire.
// haut = formulaire posé sous le H1 + 1er paragraphe, visible seulement sur mobile (< 768 px).
// cp / besoin : à passer par une page qui connaît mieux que son adresse (facultatif).
export default function DevisBobex({ locale, compact = false, id, secours = false, haut = false, cp: cpPage, besoin: besoinPage }: { locale?: string; compact?: boolean; id?: string; secours?: boolean; haut?: boolean; cp?: string; besoin?: string }) {
  const chemin = usePathname();
  const lang: L = locale === "nl" || locale === "fr" ? locale : /^\/nl(\/|$)/.test(chemin || "") ? "nl" : "fr";
  const t = T[lang];
  const [init] = useState(() => depart(chemin || "", cpPage, besoinPage));
  const [s, setS] = useState<Etat>(init.s);
  const [vu, setVu] = useState<Record<string, boolean>>({});
  const [rues, setRues] = useState<string[]>([]);
  const [envoi, setEnvoi] = useState(false);
  const [errServeur, setErrServeur] = useState("");
  const [pre, setPre] = useState(init.pre); // quelque chose a été rempli d'après la page
  const [memo, setMemo] = useState(false); // quelque chose a été repris de la mémoire locale
  // Formulaire de secours : absent du HTML servi (sinon 2 formulaires dans les pages qui ont déjà le leur) ; affiché
  // après chargement seulement si la page n'a pas d'autre formulaire visible (vérifié à chaque changement de page).
  const [cache, setCache] = useState(secours);
  const racine = useRef<HTMLDivElement>(null);
  const charge = useRef(0); // 0 : pas encore lu la mémoire ; 1 : lue (rendu suivant à ignorer) ; 2 : on peut mémoriser
  const touche = useRef<Set<string>>(new Set()); // champs tapés ou choisis par la personne : seuls ceux-là sont mémorisés
  const debut = useRef(0); // heure d'affichage du formulaire : un envoi en moins de 4 s est refusé (robots)
  const mesure = useRef({ commence: false, fini: false, abandon: false, etape: 1 });
  const rid = useId().replace(/[^a-zA-Z0-9]/g, "");
  const uid = id || "dv" + rid;

  // 1. Mémoire locale, puis 2. ce que la page nous apprend (seulement pour les champs encore vides).
  useEffect(() => {
    let g: (Partial<Etat> & { _t?: number; _etape?: number }) | null = null;
    try {
      const m = JSON.parse(localStorage.getItem(CLE) || "null");
      if (m && typeof m === "object" && m.t && Date.now() - m.t < MEMOIRE_MS && m.s) g = { ...m.s, _t: m.t, _etape: m.etape };
      else if (m) localStorage.removeItem(CLE);
      sessionStorage.removeItem("devis-bobex-v1"); // ancienne mémoire (onglet seulement)
    } catch { /* stockage refusé : rien */ }
    const p = depart(chemin || "", cpPage, besoinPage);
    const base: Etat = { ...p.s };
    touche.current.clear();
    if (g) {
      for (const k of GARDES) if (g[k] !== undefined && g[k] !== "") { (base as Record<string, unknown>)[k] = g[k]; touche.current.add(k); }
      // La commune de la page ne suit pas un code postal repris de la mémoire.
      if (touche.current.has("cp") && !touche.current.has("commune")) base.commune = "";
      // Revenu peu après (moins de 2 h) en pleine étape 2 : on y retourne directement.
      if (g._etape === 2 && g._t && Date.now() - g._t < 2 * 3600 * 1000) base.etape = 2;
    }
    if (base.etape === 2 && !(base.besoin && /^\d{4}$/.test(base.cp) && telBelge(base.tel))) base.etape = 1;
    setS(base); setMemo(touche.current.size > 0); setPre(p.pre);
    charge.current = 1;
    debut.current = Date.now();
  }, [locale, secours, chemin, cpPage, besoinPage]);
  // Liens « #devis » ordinaires de la page (hors bouton DevisCta) : mènent au premier formulaire visible. Sur mobile, la
  // section #devis du bas de page peut être masquée au profit du formulaire du haut.
  useEffect(() => {
    if (!secours) return;
    const clic = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey) return;
      const a = (e.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!a) return;
      let u: URL;
      try { u = new URL(a.href, location.href); } catch { return; }
      if (!/^#devis(-rapide)?$/.test(u.hash) || u.pathname !== location.pathname) return;
      const ancre = document.getElementById(u.hash.slice(1));
      if (ancre && ancre.offsetParent !== null) return; // la cible est visible : comportement normal
      const cible = Array.from(document.querySelectorAll<HTMLElement>("[data-devis]")).find((el) => el.offsetParent !== null);
      if (!cible) return;
      e.preventDefault();
      cible.scrollIntoView({ block: "start" });
      cible.querySelector<HTMLElement>("[data-k] button, [data-k] input")?.focus({ preventScroll: true });
    };
    document.addEventListener("click", clic);
    return () => document.removeEventListener("click", clic);
  }, [secours]);
  useEffect(() => {
    if (!secours) return;
    const autre = Array.from(document.querySelectorAll<HTMLElement>("[data-devis]")).some((el) => el !== racine.current && el.offsetParent !== null);
    setCache(autre);
    if (!autre) debut.current = Date.now();
  }, [secours, chemin]);
  // Mémoire : uniquement les champs touchés par la personne (jamais la case d'accord), sur cet appareil.
  useEffect(() => {
    mesure.current.etape = s.etape;
    // Rendu de la lecture même : s est encore vide, l'écrire effacerait la mémoire (l'autre formulaire de la page la lit).
    if (charge.current === 1) { charge.current = 2; return; }
    // Seul le formulaire visible écrit (la page peut contenir un 2e formulaire caché selon la taille d'écran).
    if (!charge.current || cache || !touche.current.size || s.etape === 3 || racine.current?.offsetParent === null) return;
    try {
      const o: Record<string, unknown> = {};
      for (const k of Array.from(touche.current)) o[k] = (s as Record<string, unknown>)[k];
      localStorage.setItem(CLE, JSON.stringify({ t: Date.now(), etape: s.etape, s: o }));
    } catch { /* rien */ }
  }, [s, cache]);
  // Abandon : la personne a commencé puis quitte la page sans envoyer (étape seulement).
  useEffect(() => {
    const quitter = () => {
      const m = mesure.current;
      if (m.commence && !m.fini && !m.abandon) { m.abandon = true; suivi("devis-abandon", { etape: m.etape }); }
    };
    window.addEventListener("pagehide", quitter);
    return () => window.removeEventListener("pagehide", quitter);
  }, []);

  const besoin = CFG.besoins.find((b) => b.id === s.besoin);
  const typeId = besoin?.typeId || CFG.besoins[0].typeId;
  const questions: Question[] = useMemo(() => (QUESTIONS[typeId] || []).filter((q) => !(besoin?.preset && q.champ in besoin.preset)), [typeId, besoin]);
  const phrases = PHRASES[typeId] || [];
  const maj = (p: Partial<Etat>) => setS((x) => ({ ...x, ...p }));
  // Saisie de la personne : mise à jour + mémorisation de ces champs.
  const saisir = (p: Partial<Etat>) => { for (const k of Object.keys(p)) if ((GARDES as readonly string[]).includes(k)) touche.current.add(k); maj(p); };
  const commencer = () => {
    const m = mesure.current;
    if (m.commence) return;
    m.commence = true;
    suivi("devis-debut", { etape: s.etape, prerempli: pre ? "oui" : "non", memoire: memo ? "oui" : "non" });
  };

  // Code postal → commune(s) (bpost, CP_TOUS) : calculé au rendu, sans chargement.
  const communes = useMemo(() => (/^\d{4}$/.test(s.cp) ? CP_TOUS[s.cp] || [] : []), [s.cp]);
  useEffect(() => {
    if (communes.length === 1 && s.commune !== communes[0]) maj({ commune: communes[0] });
    else if (communes.length > 1 && s.commune && !communes.includes(s.commune)) maj({ commune: "" });
  }, [communes]); // eslint-disable-line react-hooks/exhaustive-deps
  // Rues du code postal (BeST Address) : chargées seulement à l'étape 2.
  useEffect(() => {
    if (s.etape !== 2 || !/^\d{4}$/.test(s.cp)) { setRues([]); return; }
    let fini = false;
    fetch(`/rues/${s.cp}.json`).then((r) => (r.ok ? r.json() : [])).then((l: string[]) => { if (!fini && Array.isArray(l)) setRues(l); }).catch(() => setRues([]));
    return () => { fini = true; };
  }, [s.etape, s.cp]);

  const e1: Record<string, string> = {
    besoin: !s.besoin ? t.err.besoin : "",
    cp: !/^\d{4}$/.test(s.cp) ? t.err.cp : !enZone(s.cp) ? t.err.zone : "",
    commune: /^\d{4}$/.test(s.cp) && enZone(s.cp) && s.commune.trim().length < 2 ? t.err.commune : "",
    tel: !s.tel.trim() ? t.err.telVide : !telBelge(s.tel) ? t.err.tel : "",
  };
  // Réponses gardées seulement si elles existent dans cette question (le même nom de champ sert à d'autres catégories).
  const repDe = (q: Question, x: Etat = s) => { const r = (x.rep[q.champ] || []).filter((v) => v === NSP ? !!q.nsp : q.choix.some((c) => c.v === v)); return r.length ? r : q.def ? [q.def] : []; };
  // Choix d'une réponse : calculé sur l'état le plus récent (2 appuis presque simultanés sur 2 questions sont gardés tous les deux).
  const choisirRep = (q: Question, v: string) => {
    touche.current.add("rep");
    setS((x) => {
      const cur = repDe(q, x).filter((y) => y !== NSP), on = cur.includes(v);
      const n = v === NSP ? [NSP] : q.multi ? (on ? cur.filter((y) => y !== v) : [...cur, v]) : [v];
      return { ...x, rep: { ...x.rep, [q.champ]: n } };
    });
  };
  const e2: Record<string, string> = {};
  for (const q of questions) e2["q_" + q.champ] = repDe(q).length ? "" : q.def || q.nsp ? t.err.q : t.err.q2;
  Object.assign(e2, {
    prenom: s.prenom.trim().length < 2 ? t.err.prenom : "", nom: s.nom.trim().length < 2 ? t.err.nom : "",
    email: !emailOk(s.email) ? t.err.email : "", adresse: s.adresse.trim().length < 4 ? t.err.adresse : !/\d/.test(s.adresse) ? t.err.adresseNum : "",
  });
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
  const versHaut = () => racine.current?.scrollIntoView({ block: "start" });
  // Va à la première erreur : la place au centre de l'écran et y met le curseur. Mesure : noms des champs seulement.
  const allerErreur = (cles: string[], etape: number) => {
    const fautes = cles.filter((x) => err[x]); const k = fautes[0]; if (!k) return;
    suivi("devis-erreur", { champ: k.replace(/^q_.*/, "question"), etape, nombre: fautes.length });
    setTimeout(() => {
      const bloc = racine.current?.querySelector<HTMLElement>(`[data-k="${k}"]`);
      bloc?.scrollIntoView({ block: "center" });
      bloc?.querySelector<HTMLElement>("input, textarea, button")?.focus({ preventScroll: true });
    }, 20);
  };

  function etape2() {
    const cles = Object.keys(e1);
    setVu((v) => ({ ...v, ...Object.fromEntries(cles.map((k) => [k, true])) }));
    if (cles.some((k) => e1[k])) return allerErreur(cles, 1);
    maj({ etape: 2 }); suivi("devis-etape-2", { besoin: s.besoin, prerempli: pre ? "oui" : "non" });
    setTimeout(() => { versHaut(); racine.current?.querySelector<HTMLElement>("h2, [data-titre]")?.focus({ preventScroll: true }); }, 30);
  }
  // Description envoyée : celle de la personne, sinon composée à partir du besoin et des réponses (le partenaire en exige une).
  const libelles = () => questions.map((q) => repDe(q).filter((v) => v !== NSP).map((v) => q.choix.find((c) => c.v === v)?.[lang]).filter(Boolean).join(", ")).filter(Boolean);
  const descAuto = () => [besoin ? besoin[lang] : "", ...libelles()].filter(Boolean).join(". ") + ".";
  async function envoyer() {
    const cles = Object.keys(e2);
    setVu((v) => ({ ...v, ...Object.fromEntries(cles.map((k) => [k, true])) }));
    if (Object.values(e1).some(Boolean)) { maj({ etape: 1 }); return; }
    if (cles.some((k) => e2[k])) return allerErreur(cles, 2);
    setEnvoi(true); setErrServeur("");
    const extras: Record<string, string[]> = { ...(besoin?.preset || {}) } as Record<string, string[]>;
    for (const q of questions) { const v = repDe(q).filter((x) => x !== NSP); if (v.length) extras[q.champ] = v; }
    try {
      const r = await fetch("/api/devis", {
        method: "POST", headers: { "content-type": "application/json" },
        body: JSON.stringify({
          langue: lang, besoin: besoin ? besoin[lang] : "", typeId, extras, codePostal: s.cp, commune: s.commune.trim(), telephone: s.tel,
          prenom: s.prenom.trim(), nom: s.nom.trim(), email: s.email.trim(), adresse: s.adresse.trim(), remarques: (s.desc.trim() || descAuto()).slice(0, 900),
          promoOptin: s.promo, page: location.pathname, dureeMs: Date.now() - (debut.current || Date.now()), website: (racine.current?.querySelector<HTMLInputElement>("input[name=website]")?.value || ""),
          consentement: { accepte: s.consent, texte: t.consent, version: POLITIQUE_VERSION, url: location.href, horodatage: new Date().toISOString(), userAgent: navigator.userAgent.slice(0, 200) },
        }),
      });
      const j = await r.json().catch(() => ({}));
      if (r.status === 429) { suivi("devis-erreur", { champ: "serveur", etape: 2, code: 429 }); setErrServeur(j.erreur === "plafond" ? t.err.plafond : t.err.limite); return; }
      if (!r.ok || !j.ok) { suivi("devis-erreur", { champ: "serveur", etape: 2, code: r.status }); throw new Error("ko"); }
      mesure.current.fini = true;
      suivi("devis-envoye", { besoin: s.besoin, prerempli: pre ? "oui" : "non", description: s.desc.trim() ? "ecrite" : "auto" });
      try { localStorage.removeItem(CLE); } catch { /* rien */ }
      touche.current.clear();
      setS({ ...VIDE, etape: 3 }); setVu({});
      setTimeout(() => { versHaut(); racine.current?.querySelector<HTMLElement>("[data-titre]")?.focus({ preventScroll: true }); }, 30);
    } catch { setErrServeur(t.err.serveur); } finally { setEnvoi(false); }
  }
  function oublier() {
    try { localStorage.removeItem(CLE); } catch { /* rien */ }
    touche.current.clear(); setMemo(false); setVu({});
    setS({ ...VIDE });
  }

  // Secours masqué (la page a déjà un formulaire visible) : sur mobile, un bouton qui remonte à ce formulaire.
  if (cache) {
    if (!secours) return null;
    const remonter = (e: React.MouseEvent) => {
      const cible = Array.from(document.querySelectorAll<HTMLElement>("[data-devis]")).find((el) => el.offsetParent !== null);
      if (!cible) return;
      e.preventDefault();
      suivi("devis-bouton", { page: location.pathname, bas: "oui" });
      cible.scrollIntoView({ block: "start" });
      cible.querySelector<HTMLElement>("[data-k] button, [data-k] input")?.focus({ preventScroll: true });
    };
    return <p className={st.bas} style={{ ["--bx-a" as string]: CFG.accent }}><a href="#devis" data-devis-bas="" className={st.basBtn} onClick={remonter}>{lang === "nl" ? "Mijn offertes aanvragen" : "Demander mes devis"}</a></p>;
  }
  const bar = (n: number) => (
    <div className={st.prog}><p className={st.etape}>{t.etape(n)}</p><div className={st.track} aria-hidden="true"><div style={{ width: n === 1 ? "50%" : "100%" }} /></div></div>
  );
  const rassure = (
    <ul className={st.rass}>
      <li><span aria-hidden="true">✓</span> {t.r1}</li><li><span aria-hidden="true">✓</span> {t.r2}</li><li><span aria-hidden="true">✓</span> {t.r3}</li>
      <li><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false"><path fill="currentColor" d="M12 2a5 5 0 0 0-5 5v3H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8a2 2 0 0 0-2-2h-1V7a5 5 0 0 0-5-5Zm-3 8V7a3 3 0 1 1 6 0v3H9Z" /></svg> {t.r4}</li>
    </ul>
  );
  const champ = (k: "prenom" | "nom", label: string, extra: Record<string, string>) => (
    <div className={st.f} data-k={k}>
      <label htmlFor={`${uid}-${k}`}>{label}</label>
      <input {...attrs(k)} value={s[k]} onChange={(e) => saisir({ [k]: e.target.value } as Partial<Etat>)} {...extra} />
      {montre(k)}
    </div>
  );
  const cartes = (k: string, legend: string, items: { v: string; l: string }[], estOn: (v: string) => boolean, choisir: (v: string) => void) => (
    <fieldset className={st.f} data-k={k} aria-describedby={vu[k] && err[k] ? errId(k) : undefined}>
      <legend>{legend}</legend>
      <div className={st.cards}>
        {items.map((c) => (
          <button type="button" key={c.v} aria-pressed={estOn(c.v)} className={`${estOn(c.v) ? st.on : ""} ${c.v === NSP ? st.nsp : ""}`} onClick={() => choisir(c.v)}>
            <span className={st.rond} aria-hidden="true" />{c.l}
          </button>
        ))}
      </div>
      {montre(k)}
    </fieldset>
  );
  const sug = suggestion(s.email);
  const rueSeule = rues.length > 0 && rues.includes(s.adresse.trim());
  const phrasesDe = (d: string) => d.split(/\.\s*/).map((x) => x.trim()).filter(Boolean);
  const basculer = (ph: string) => {
    touche.current.add("desc");
    setS((x) => {
      const l = phrasesDe(x.desc);
      const n = l.includes(ph) ? l.filter((y) => y !== ph) : [...l, ph];
      return { ...x, desc: n.length ? n.join(". ") + "." : "" };
    });
  };

  return (
    <div ref={racine} id={secours ? "devis" : undefined} data-devis="" onPointerDownCapture={commencer} onKeyDownCapture={commencer} onInputCapture={commencer}
      className={`${st.box} ${compact ? st.compact : ""} ${secours ? st.secours : ""} ${haut ? st.haut : ""}`} style={{ ["--bx-a" as string]: CFG.accent }}>
      {s.etape === 3 ? (
        <div className={st.merci} role="status">
          <h2 className={st.h} tabIndex={-1} data-titre="">{t.merciT}</h2>
          <ol>{t.merci.map((m) => <li key={m}>{m}</li>)}</ol>
          <p className={st.note}><strong>{t.merciTel}</strong></p>
        </div>
      ) : s.etape === 1 ? (
        <form key="etape1" noValidate onSubmit={(e) => { e.preventDefault(); etape2(); }} aria-label={t.etape(1)}>
          {bar(1)}
          {memo ? <p className={st.info}>{t.memoire} <button type="button" className={st.lien} onClick={oublier}>{t.oublier}</button></p>
            : pre ? <p className={st.info}>{t.preRempli}</p> : null}
          {cartes("besoin", t.besoin, CFG.besoins.map((b) => ({ v: b.id, l: b[lang] })), (v) => s.besoin === v, (v) => saisir({ besoin: v }))}
          <div className={st.f} data-k="cp">
            <label htmlFor={`${uid}-cp`}>{t.cp}</label>
            {aide("cp")}
            <input {...attrs("cp", true)} inputMode="numeric" pattern="[0-9]*" autoComplete="postal-code" maxLength={4} enterKeyHint="next" value={s.cp}
              onChange={(e) => saisir({ cp: e.target.value.replace(/\D/g, "").slice(0, 4) })} />
            {montre("cp")}
          </div>
          {communes.length > 1 ? (
            cartes("commune", t.communeChoix, communes.map((c) => ({ v: c, l: c })), (v) => s.commune === v, (v) => saisir({ commune: v }))
          ) : (
            <div className={st.f} data-k="commune">
              <label htmlFor={`${uid}-commune`}>{t.commune}</label>
              <input {...attrs("commune")} autoComplete="address-level2" enterKeyHint="next" value={s.commune} onChange={(e) => saisir({ commune: e.target.value })} />
              {montre("commune")}
            </div>
          )}
          <div className={st.f} data-k="tel">
            <label htmlFor={`${uid}-tel`}>{t.tel}</label>
            {aide("tel")}
            <input {...attrs("tel", true)} type="tel" inputMode="tel" autoComplete="tel" enterKeyHint="next" value={s.tel} onChange={(e) => saisir({ tel: e.target.value })} />
            {montre("tel")}
          </div>
          <button type="submit" className={st.go}>{t.suivant}</button>
          {rassure}
        </form>
      ) : (
        <form key="etape2" noValidate onSubmit={(e) => { e.preventDefault(); envoyer(); }} aria-label={t.etape(2)}>
          {bar(2)}
          <button type="button" className={st.retour} onClick={() => { maj({ etape: 1 }); setTimeout(versHaut, 30); }}>{t.retour}</button>
          <h2 className={st.h} tabIndex={-1} data-titre="">{t.titre2}</h2>
          <p className={st.recap}>{besoin?.[lang]} · {s.cp} {s.commune} · {s.tel}</p>
          {questions.map((q) => {
            const choix = q.nsp ? [...q.choix, { v: NSP, fr: T.fr.nsp, nl: T.nl.nsp }] : q.choix;
            return cartes("q_" + q.champ, q[lang], choix.map((c) => ({ v: c.v, l: c[lang] })), (v) => repDe(q).includes(v), (v) => choisirRep(q, v));
          })}
          {champ("prenom", t.prenom, { autoComplete: "given-name", autoCapitalize: "words", enterKeyHint: "next" })}
          {champ("nom", t.nom, { autoComplete: "family-name", autoCapitalize: "words", enterKeyHint: "next" })}
          <div className={st.f} data-k="email">
            <label htmlFor={`${uid}-email`}>{t.email}</label>
            {aide("email")}
            <input {...attrs("email", true)} type="email" inputMode="email" autoComplete="email" autoCapitalize="off" spellCheck={false} enterKeyHint="next"
              value={s.email} onChange={(e) => saisir({ email: e.target.value })} />
            {sug ? <p className={st.sug}>{t.suggestion} <button type="button" className={st.lien} onClick={() => saisir({ email: sug })}>{sug}</button> ?</p> : null}
            {montre("email")}
          </div>
          <div className={st.f} data-k="adresse">
            <label htmlFor={`${uid}-adresse`}>{t.adresse}</label>
            {aide("adresse")}
            <input {...attrs("adresse", true)} autoComplete="street-address" enterKeyHint="next" list={rues.length ? `${uid}-rues` : undefined}
              value={s.adresse} onChange={(e) => saisir({ adresse: e.target.value })} />
            {rues.length ? <datalist id={`${uid}-rues`}>{rues.map((r) => <option key={r} value={r} />)}</datalist> : null}
            {rueSeule && !(vu.adresse && err.adresse) ? <p className={st.sug}>{t.numero}</p> : null}
            {montre("adresse")}
          </div>
          <div className={st.f} data-k="desc">
            <label htmlFor={`${uid}-desc`}>{t.desc}</label>
            {phrases.length ? <p className={st.aide} id={`${uid}-desc-aide`}>{t.descAide}</p> : null}
            {phrases.length ? (
              <div className={st.chips}>
                {phrases.map((p) => { const on = phrasesDe(s.desc).includes(p[lang]); return (
                  <button type="button" key={p.fr} aria-pressed={on} className={on ? st.on : ""} onClick={() => basculer(p[lang])}>
                    <span aria-hidden="true">{on ? "✓" : "+"}</span> {p[lang]}
                  </button>
                ); })}
              </div>
            ) : null}
            <textarea id={`${uid}-desc`} aria-describedby={phrases.length ? `${uid}-desc-aide` : undefined} rows={3} maxLength={900} value={s.desc} onChange={(e) => saisir({ desc: e.target.value })} />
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
            <input type="checkbox" id={`${uid}-promo`} checked={s.promo} onChange={(e) => saisir({ promo: e.target.checked })} />
            <span>{t.promo}</span>
          </label>
          <input type="text" name="website" tabIndex={-1} autoComplete="off" className={st.hp} aria-hidden="true" />
          {errServeur ? <p className={st.err} role="alert"><Icone /> <span>{errServeur}</span></p> : null}
          <p className={st.note}>{t.rassure}</p>
          <button type="submit" className={st.go} disabled={envoi}>{envoi ? t.envoi : t.envoyer}</button>
          {rassure}
          {rues.length ? <p className={st.source}>{t.source}</p> : null}
        </form>
      )}
    </div>
  );
}
