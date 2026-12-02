// Ancien formulaire remplacé le 02/12/2026 par le formulaire de devis en 2 étapes (DevisBobex, kit ~/leads-bruxelles/bobex/kit/).
// Les anciennes props sont acceptées et ignorées, pour ne rien casser dans les pages qui l'utilisent.
import DevisBobex from "./DevisBobex";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type LeadFormLabels = any;

export default function ContactForm(props: { locale?: string; lang?: string; compact?: boolean; [k: string]: unknown }) {
  const l = props.locale ?? props.lang;
  return <DevisBobex locale={typeof l === "string" ? l : undefined} compact={!!props.compact} />;
}
