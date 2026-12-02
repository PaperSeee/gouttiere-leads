import ViePriveeBobex from "@/components/ViePriveeBobex";
import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

// Page vie privée dédiée (02/12/2026, demande Bobex : même format que les 10 autres sites de la flotte).
// La section « Demandes de devis : transmission à Bobex.com NV » vient du kit commun (ViePriveeBobex) :
// ne pas la recopier ici, ne pas l'éditer site par site.
export const metadata: Metadata = {
  title: { absolute: "Politique de confidentialité | Gouttières Bruxelles" },
  description:
    "Données collectées par le formulaire de devis, transmission à Bobex.com NV avec votre accord, durées de conservation, mesure d'audience et vos droits.",
  alternates: { canonical: "https://www.nettoyage-gouttieres-bruxelles.be/confidentialite" },
  robots: { index: false, follow: true },
};

export default function Confidentialite() {
  return (
    <>
      <Breadcrumb
        items={[
          { label: "Accueil", href: "/" },
          { label: "Politique de confidentialité" },
        ]}
      />

      <section className="py-16 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Politique de confidentialité</h1>
          <p className="text-sm text-gray-500 mb-8">Dernière mise à jour : 2 décembre 2026</p>

          <ViePriveeBobex />

          <div className="space-y-8 text-[17px]">
            <section>
              <h2 className="text-xl font-bold text-gray-900 mb-3">1. Responsable du traitement</h2>
              <p className="text-gray-700 leading-relaxed">
                Ilias Dorhmi, entreprise individuelle sous le nom commercial HqDigital, numéro d&apos;entreprise (BCE)
                BE 1043.624.483, Hof ter Lokerenstraat, 9320 Aalst (Belgique). Contact vie privée : ilias300@outlook.be.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-gray-900 mb-3">2. Données collectées par le formulaire</h2>
              <p className="text-gray-700 leading-relaxed">
                Quand vous remplissez le formulaire de demande de devis, nous recevons votre prénom, votre nom, votre
                adresse (rue, numéro, code postal, commune), votre numéro de téléphone, votre adresse e-mail, le type de
                travaux, vos réponses aux questions du formulaire et votre description. Elles servent uniquement à
                traiter votre demande de devis et ne sont jamais vendues à des fins publicitaires.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-gray-900 mb-3">3. À qui vont vos données</h2>
              <p className="text-gray-700 leading-relaxed">
                Uniquement si vous cochez dans le formulaire la case « J&apos;accepte que ma demande soit transmise à
                Bobex.com NV… », votre demande est transmise à Bobex.com NV, et à personne d&apos;autre (détails dans la
                section « Demandes de devis : transmission à Bobex.com NV » ci-dessus). Case non cochée : rien n&apos;est
                transmis. Nous conservons la preuve de votre accord et vous pouvez le retirer à tout moment par e-mail.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-gray-900 mb-3">4. Durée de conservation</h2>
              <p className="text-gray-700 leading-relaxed">
                La copie de votre demande est effacée au plus tard 12 mois après sa réception ; seule la preuve de votre
                accord (date, texte accepté, version) est gardée 5 ans à compter de votre demande, puis effacée.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-gray-900 mb-3">5. Mesure d&apos;audience et cookies</h2>
              <p className="text-gray-700 leading-relaxed mb-3">
                <strong>Umami</strong> mesure la fréquentation (pages vues, clics sur les boutons de devis) sans cookie
                et sans vous identifier.
              </p>
              <p className="text-gray-700 leading-relaxed mb-3">
                <strong>Microsoft Clarity</strong> (Microsoft Ireland Operations Ltd) mesure les pages vues, les clics
                et le défilement, et peut relire des sessions de navigation, les saisies dans les formulaires étant
                masquées. Ses cookies ne sont déposés qu&apos;après votre accord dans le bandeau affiché lors de la
                première visite ; sans accord, Clarity fonctionne sans cookie.
              </p>
              <p className="text-gray-700 leading-relaxed">
                <strong>Google Analytics 4</strong> (Google Ireland Ltd), lorsqu&apos;il est activé sur le site, ne
                dépose ses cookies qu&apos;après votre accord. Aucun cookie publicitaire n&apos;est utilisé. Vous pouvez
                changer d&apos;avis en effaçant les données du site dans votre navigateur.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-gray-900 mb-3">6. Vos droits</h2>
              <p className="text-gray-700 leading-relaxed">
                Conformément au RGPD et à la loi belge du 30 juillet 2018, vous disposez d&apos;un droit d&apos;accès, de
                rectification, d&apos;effacement, de limitation, de portabilité et d&apos;opposition, et vous pouvez
                retirer votre accord à tout moment. Écrivez à ilias300@outlook.be. Vous pouvez aussi introduire une
                plainte auprès de l&apos;Autorité de protection des données (autoriteprotectiondonnees.be).
              </p>
            </section>

            <p className="text-sm text-gray-500">
              Voir aussi les{" "}
              <Link href="/mentions-legales" className="font-semibold text-[#1A4731] underline hover:text-[#F97316]">
                mentions légales
              </Link>
              .
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
