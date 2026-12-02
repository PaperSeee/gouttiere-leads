import type { Metadata } from "next";
import Link from "next/link";
import { Mail, MapPin, Clock } from "lucide-react";
import Breadcrumb from "@/components/Breadcrumb";
import ContactForm from "@/components/ContactForm";
import { avecOg } from "@/lib/og";

export const metadata: Metadata = avecOg({
  title: { absolute: "Contact et devis gratuit | Gouttières Bruxelles" },
  description:
    "Devis gratuit pour vos gouttières à Bruxelles : remplissez le formulaire : des professionnels de votre région vous contactent pour un devis.",
  keywords: ["contact nettoyage gouttières Bruxelles", "devis gouttières Bruxelles gratuit", "demande devis gouttières"],
  alternates: { canonical: "https://www.nettoyage-gouttieres-bruxelles.be/contact" },
  openGraph: {
    title: "Contact — Devis Gratuit Nettoyage Gouttières Bruxelles",
    description: "Demandez votre devis gratuit, sans engagement.",
    url: "https://www.nettoyage-gouttieres-bruxelles.be/contact",
    type: "website",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Contact nettoyage gouttières Bruxelles" }],
  },
});

export default function Contact() {
  return (
    <>
      <Breadcrumb
        items={[
          { label: "Accueil", href: "/" },
          { label: "Contact" },
        ]}
      />

      <section className="bg-[#1A4731] text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl sm:text-4xl font-bold mb-4">Contactez-nous</h1>
          <p className="text-gray-300 text-lg max-w-2xl">
            Demandez votre devis gratuit ou posez-nous vos questions. Un conseiller vous rappelle (en général sous 48 heures ouvrables) pour préciser votre demande, puis des professionnels de votre région vous contactent pour un devis gratuit et sans engagement.
          </p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Coordonnées */}
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-8">Nos coordonnées</h2>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="bg-green-100 p-3 rounded-xl flex-shrink-0">
                    <Mail size={22} className="text-[#1A4731]" />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">Email</p>
                    <a
                      href="mailto:contact@nettoyage-gouttieres-bruxelles.be"
                      className="text-[#1A4731] hover:text-[#F97316] transition-colors text-sm break-all"
                    >
                      contact@nettoyage-gouttieres-bruxelles.be
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-green-100 p-3 rounded-xl flex-shrink-0">
                    <MapPin size={22} className="text-[#1A4731]" />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">Zone d&apos;intervention</p>
                    <p className="text-gray-600 text-sm">
                      Toutes les 19 communes de Bruxelles-Capitale : Anderlecht, Auderghem,
                      Berchem-Sainte-Agathe, Bruxelles, Etterbeek, Evere, Forest,
                      Ganshoren, Ixelles, Jette, Koekelberg, Molenbeek-Saint-Jean,
                      Saint-Gilles, Saint-Josse-ten-Noode, Schaerbeek, Uccle,
                      Watermael-Boitsfort, Woluwe-Saint-Lambert, Woluwe-Saint-Pierre.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-green-100 p-3 rounded-xl flex-shrink-0">
                    <Clock size={22} className="text-[#1A4731]" />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">Horaires</p>
                    <p className="text-gray-600 text-sm">Lundi – Vendredi : 7h30 – 18h00</p>
                    <p className="text-gray-600 text-sm">Samedi : 8h00 – 14h00</p>
                    <p className="text-[#F97316] text-sm font-semibold mt-1">Débouchage : délai annoncé au téléphone</p>
                  </div>
                </div>
              </div>

              <div className="mt-8 bg-orange-50 border border-orange-200 rounded-2xl p-5">
                <p className="font-bold text-[#F97316] mb-1">Devis toujours gratuit</p>
                <p className="text-gray-600 text-sm">
                  Nous ne facturons jamais le déplacement pour établir un devis.
                  Votre visite d&apos;inspection est entièrement gratuite et sans engagement.
                </p>
                <p className="mt-3 text-sm text-gray-600">
                  Pour en savoir plus sur ce site, consultez la page{" "}
                  <Link href="/a-propos" className="font-semibold text-[#1A4731] underline hover:text-[#F97316]">à propos</Link> ; les
                  informations légales figurent dans les{" "}
                  <Link href="/mentions-legales" className="font-semibold text-[#1A4731] underline hover:text-[#F97316]">mentions légales</Link> et la{" "}
                  <Link href="/confidentialite" className="font-semibold text-[#1A4731] underline hover:text-[#F97316]">politique de confidentialité</Link>.
                </p>
              </div>
            </div>

            {/* Formulaire */}
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-8">Formulaire de contact</h2>
              <div className="bg-gray-50 rounded-2xl p-6">
                <ContactForm />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
