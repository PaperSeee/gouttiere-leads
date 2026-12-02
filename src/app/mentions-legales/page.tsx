import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  title: { absolute: "Mentions légales | Gouttières Bruxelles" },
  description:
    "Mentions légales de nettoyage-gouttieres-bruxelles.be : éditeur HqDigital, hébergeur, nature du service de mise en relation et lien vers la politique de confidentialité.",
  alternates: { canonical: "https://www.nettoyage-gouttieres-bruxelles.be/mentions-legales" },
  robots: { index: false, follow: true },
};

export default function MentionsLegales() {
  return (
    <>
      <Breadcrumb
        items={[
          { label: "Accueil", href: "/" },
          { label: "Mentions légales" },
        ]}
      />

      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-8">Mentions Légales</h1>

          <div className="prose prose-gray max-w-none space-y-8">
            <section>
              <h2 className="text-xl font-bold text-gray-900 mb-3">1. Identification de l&apos;entreprise</h2>
              <p className="text-gray-600 leading-relaxed">
                <strong>Dénomination :</strong> Nettoyage Gouttières Bruxelles<br />
                <strong>Domaine :</strong> nettoyage-gouttieres-bruxelles.be<br />
                <strong>Éditeur :</strong> Ilias Dorhmi, entreprise individuelle sous le nom commercial HqDigital, numéro d&apos;entreprise (BCE) BE 1043.624.483, Hof ter Lokerenstraat, 9320 Aalst (Belgique)<br />
                <strong>Responsable de la publication :</strong> Ilias Dorhmi<br />
                <strong>Zone d&apos;activité :</strong> Bruxelles, Belgique<br />
                                <strong>Email :</strong> ilias300@outlook.be<br />
                <strong>Activité :</strong> Site d&apos;information et de mise en relation (nettoyage, débouchage, réparation et entretien de gouttières)
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-gray-900 mb-3">2. Hébergement du site</h2>
              <p className="text-gray-600 leading-relaxed">
                Ce site est hébergé par Cloudflare, Inc., 101 Townsend Street, San Francisco, CA 94107, États-Unis.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-gray-900 mb-3">3. Nature du service</h2>
              <p className="text-gray-600 leading-relaxed mb-3">
                Ce site est un service d&apos;information et de mise en relation. L&apos;éditeur n&apos;effectue
                lui-même aucune intervention : votre demande est enregistrée par ses soins et, si vous cochez la
                case prévue dans le formulaire, transmise à des professionnels de votre région, seuls responsables
                de leur devis, de leurs prix, de leurs délais et des travaux qu&apos;ils réalisent.
              </p>
              <p className="text-gray-600 leading-relaxed">
                Les prix cités sur le site sont des prix indicatifs, pas un devis : le prix exact est fixé par le
                professionnel avant l&apos;intervention.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-gray-900 mb-3">4. Propriété intellectuelle</h2>
              <p className="text-gray-600 leading-relaxed">
                L&apos;ensemble du contenu de ce site (textes, images, logos, structure) est la propriété
                exclusive de l&apos;éditeur. Toute reproduction, même partielle,
                est interdite sans autorisation préalable et écrite.
              </p>
            </section>

            <section id="donnees-personnelles">
              <h2 className="text-xl font-bold text-gray-900 mb-3">5. Protection des données personnelles et cookies</h2>
              <p className="text-gray-600 leading-relaxed">
                Les données saisies dans le formulaire de devis, leur transmission à Bobex.com NV (uniquement avec votre
                accord), leurs durées de conservation, la mesure d&apos;audience, les cookies et vos droits sont décrits
                dans notre{" "}
                <Link href="/confidentialite" className="font-semibold text-[#1A4731] underline hover:text-[#F97316]">politique de confidentialité</Link>.
                Responsable du traitement : Ilias Dorhmi (HqDigital), à l&apos;adresse indiquée ci-dessus. Contact :
                ilias300@outlook.be.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-gray-900 mb-3">6. Responsabilité</h2>
              <p className="text-gray-600 leading-relaxed">
                Les informations fournies sur ce site sont données à titre indicatif. Les tarifs
                mentionnés sont des fourchettes indicatives susceptibles de varier selon les
                conditions d&apos;intervention. Le devis précis est établi gratuitement par le professionnel
                indépendant, avant toute intervention.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-gray-900 mb-3">7. Droit applicable</h2>
              <p className="text-gray-600 leading-relaxed">
                Les présentes mentions légales sont régies par le droit belge. En cas de litige,
                les tribunaux compétents de l&apos;arrondissement judiciaire de Bruxelles seront seuls compétents.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-gray-900 mb-3">8. Contact</h2>
              <p className="text-gray-600 leading-relaxed">
                Pour toute question relative à ces mentions légales ou à la protection de vos
                données personnelles :<br />
                Email : ilias300@outlook.be
              </p>
            </section>
          </div>
        </div>
      </section>
    </>
  );
}
