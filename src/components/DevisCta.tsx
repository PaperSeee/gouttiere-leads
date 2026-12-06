"use client";
// Bouton « Recevoir mes devis gratuits » (02/12/2026, kit commun ~/leads-bruxelles/bobex/kit/) : remplace les anciens boutons
// d'appel. Descend jusqu'au formulaire de la page (chaque page en a un : le layout en pose un en bas, DevisBobex secours).
// Pas de fenêtre surgissante (visiteurs âgés). DevisBar : barre fixe en bas de l'écran sur mobile avec ce bouton.
import { useEffect, useState, type CSSProperties, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import CFG from "@/lib/bobex-site";
import st from "./Devis.module.css";

const nlDe = (p: string | null) => !!p && /^\/nl(\/|$)/.test(p);
export const LIBELLE = { fr: "Recevoir mes devis gratuits", nl: "Mijn gratis offertes ontvangen" };
const COURT = { fr: "Devis gratuits", nl: "Gratis offertes" };

export default function DevisCta({ className, style, children, nl, court }: { className?: string; style?: CSSProperties; children?: ReactNode; nl?: boolean; court?: boolean }) {
  const p = usePathname();
  const estNl = nl ?? nlDe(p);
  function aller(e: React.MouseEvent) {
    try { window.umami?.track("devis-bouton", { page: location.pathname }); } catch { /* rien */ }
    const cible = Array.from(document.querySelectorAll<HTMLElement>("[data-devis]")).find((el) => el.offsetParent !== null);
    if (!cible) return; // lien #devis classique
    e.preventDefault();
    cible.scrollIntoView({ block: "start" });
    // Focus sur la première question (pas sur « Tout effacer » ; pas de clavier qui s'ouvre tout seul sur mobile).
    cible.querySelector<HTMLElement>("[data-k] button, [data-k] input")?.focus({ preventScroll: true });
  }
  return <a href="#devis" className={className} style={style} onClick={aller}>{children ?? (court ? (estNl ? COURT.nl : COURT.fr) : estNl ? LIBELLE.nl : LIBELLE.fr)}</a>;
}

// La barre se cache quand un formulaire est à l'écran (elle cachait le bas du formulaire et faisait doublon, 06/12/2026).
// Seuils larges (06/12 soir) : dès que le haut d'un formulaire entre dans l'écran, la barre s'efface — sinon, quand le
// formulaire commence à 690-780 px sur un écran de 844 px, elle restait affichée par-dessus la première question.
export function DevisBar() {
  const [cache, setCache] = useState(false);
  useEffect(() => {
    let attente = 0;
    const voir = () => {
      attente = 0;
      const h = window.innerHeight;
      setCache(Array.from(document.querySelectorAll<HTMLElement>("[data-devis]")).some((el) => {
        if (el.offsetParent === null) return false;
        const r = el.getBoundingClientRect();
        return r.top < h - 20 && r.bottom > 20;
      }));
    };
    const plusTard = () => { if (!attente) attente = window.requestAnimationFrame(voir); };
    voir();
    window.addEventListener("scroll", plusTard, { passive: true });
    window.addEventListener("resize", plusTard);
    return () => { window.removeEventListener("scroll", plusTard); window.removeEventListener("resize", plusTard); if (attente) window.cancelAnimationFrame(attente); };
  }, []);
  return (
    <>
      <div className={st.barPlace} aria-hidden="true" />
      <div className={`${st.bar} ${cache ? st.barCache : ""}`} style={{ ["--bx-a" as string]: CFG.accent } as CSSProperties}>
        <DevisCta className={st.barBtn} />
      </div>
    </>
  );
}
