"use client";
// Bouton « Recevoir mes devis gratuits » (02/12/2026, kit commun ~/leads-bruxelles/bobex/kit/) : remplace les anciens boutons
// d'appel. Descend jusqu'au formulaire de la page (chaque page en a un : le layout en pose un en bas, DevisBobex secours).
// Pas de fenêtre surgissante (visiteurs âgés). DevisBar : barre fixe en bas de l'écran sur mobile avec ce bouton.
import type { CSSProperties, ReactNode } from "react";
import { usePathname } from "next/navigation";
import CFG from "@/lib/bobex-site";
import st from "./DevisBobex.module.css";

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
    cible.querySelector<HTMLElement>("button, input")?.focus({ preventScroll: true });
  }
  return <a href="#devis" className={className} style={style} onClick={aller}>{children ?? (court ? (estNl ? COURT.nl : COURT.fr) : estNl ? LIBELLE.nl : LIBELLE.fr)}</a>;
}

export function DevisBar() {
  return (
    <>
      <div className={st.barPlace} aria-hidden="true" />
      <div className={st.bar} style={{ ["--bx-a" as string]: CFG.accent } as CSSProperties}>
        <DevisCta className={st.barBtn} />
      </div>
    </>
  );
}
