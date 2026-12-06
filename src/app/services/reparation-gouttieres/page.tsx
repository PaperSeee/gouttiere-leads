import DevisCta from "@/components/DevisCta";
import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle, ArrowRight, Wrench } from "lucide-react";
import Breadcrumb from "@/components/Breadcrumb";
import ContactForm from "@/components/ContactForm";
import ServiceGuides from "@/components/ServiceGuides";
import { avecOg } from "@/lib/og";

import DevisBobex from "@/components/DevisBobex";
export const metadata: Metadata = avecOg({
  title: { absolute: "Réparation de gouttières à Bruxelles | Gouttières Bruxelles" },
  description:
    "Réparation de gouttières à Bruxelles : joint dès 40 €, crochet dès 8 €, tronçon zinc, PVC ou alu au mètre. Fuites, soudures, fixations. Devis gratuit.",
  alternates: { canonical: "https://www.nettoyage-gouttieres-bruxelles.be/services/reparation-gouttieres" },
  keywords: ["réparation gouttières Bruxelles", "gouttières qui fuient Bruxelles", "fixation gouttières Bruxelles", "remplacement gouttières endommagées"],
  openGraph: {
    type: "website",
    title: "Réparation Gouttières Bruxelles — PVC, Zinc, Alu",
    description: "Réparation et remplacement gouttières à Bruxelles. Tous matériaux : PVC, zinc, aluminium, cuivre. Devis gratuit.",
    url: "https://www.nettoyage-gouttieres-bruxelles.be/services/reparation-gouttieres",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Réparation gouttières Bruxelles" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Réparation Gouttières Bruxelles — Devis Gratuit",
    description: "Réparation et remplacement gouttières à Bruxelles. Tous matériaux. Devis gratuit.",
    images: ["/opengraph-image"],
  },
});

const communes = [
  { name: "Anderlecht", slug: "anderlecht" },
  { name: "Auderghem", slug: "auderghem" },
  { name: "Berchem-Sainte-Agathe", slug: "berchem-sainte-agathe" },
  { name: "Bruxelles", slug: "bruxelles" },
  { name: "Etterbeek", slug: "etterbeek" },
  { name: "Evere", slug: "evere" },
  { name: "Forest", slug: "forest" },
  { name: "Ganshoren", slug: "ganshoren" },
  { name: "Ixelles", slug: "ixelles" },
  { name: "Jette", slug: "jette" },
  { name: "Koekelberg", slug: "koekelberg" },
  { name: "Molenbeek-Saint-Jean", slug: "molenbeek-saint-jean" },
  { name: "Saint-Gilles", slug: "saint-gilles" },
  { name: "Saint-Josse-ten-Noode", slug: "saint-josse-ten-noode" },
  { name: "Schaerbeek", slug: "schaerbeek" },
  { name: "Uccle", slug: "uccle" },
  { name: "Watermael-Boitsfort", slug: "watermael-boitsfort" },
  { name: "Woluwe-Saint-Lambert", slug: "woluwe-saint-lambert" },
  { name: "Woluwe-Saint-Pierre", slug: "woluwe-saint-pierre" },
];

export default function ReparationGouttieres() {
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Réparation et remplacement de gouttières Bruxelles",
    provider: {
      "@id": "https://www.nettoyage-gouttieres-bruxelles.be/#business",
    },
    areaServed: "Bruxelles",
    description: "Réparation et remplacement de gouttières à Bruxelles. Tous matériaux : PVC, zinc, aluminium, cuivre. Devis gratuit.",
    offers: {
      "@type": "Offer",
      priceRange: "40-200€",
    },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <Breadcrumb
        items={[
          { label: "Accueil", href: "/" },
          { label: "Services", href: "/services" },
          { label: "Réparation gouttières" },
        ]}
      />

      <section className="bg-[#1A4731] text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="flex items-center gap-2 mb-4">
              <Wrench size={24} className="text-[#F97316]" />
              <span className="text-[#F97316] font-semibold">Réparation & remplacement</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-bold mb-4">
              Réparation et Remplacement de Gouttières à Bruxelles
            </h1>
            <p className="text-gray-300 text-lg mb-6 leading-relaxed">
              Réparer une gouttière à Bruxelles coûte en général 40 à 80 € pour un joint ou un collet qui fuit, et 8 à 15 € par crochet remplacé ; un tronçon se remplace au mètre, de 15 à 25 €/ml en PVC à 35 à 55 €/ml en zinc, pose comprise. Le devis gratuit tranche entre réparation ciblée et remplacement.
            </p>
            {/* Mobile : formulaire juste sous le titre et le 1er paragraphe (masqué ≥ 768 px). */}
            <DevisBobex haut compact />
            <DevisCta className="inline-flex items-center gap-2 bg-[#F97316] hover:bg-orange-500 text-white font-bold px-6 py-3 rounded-xl transition-colors" />
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2 prose prose-gray max-w-none">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Réparer ou remplacer ?</h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                La décision entre réparation et remplacement dépend de l&apos;état général de vos gouttières
                et de leur ancienneté. Une gouttière en PVC de moins de 10 ans avec une simple fissure
                ou un joint décollé peut généralement être réparée à moindre coût. En revanche, une
                gouttière en zinc des années 1970-1980, comme on en trouve fréquemment à Woluwe-Saint-Lambert
                ou Etterbeek, peut être trop corrodée pour mériter une réparation partielle.
              </p>
              <p className="text-gray-600 leading-relaxed mb-4">
                Dans les maisons ouvrières de Forest ou les immeubles Art Nouveau de Schaerbeek, les
                gouttières en PVC posées lors de rénovations des années 1990 sont souvent fragilisées
                par les variations thermiques et présentent des fissures longitudinales typiques.
                Le professionnel évalue chaque situation individuellement pour vous conseiller
                objectivement.
              </p>

              <h2 className="text-2xl font-bold text-gray-900 mb-4 mt-8">Types de réparations réalisées</h2>
              <div className="grid sm:grid-cols-2 gap-4 mb-6">
                {[
                  "Colmatage de fissures et fentes",
                  "Remplacement de joints de dilatation",
                  "Réfection des collets de jonction",
                  "Remplacement de crochets cassés",
                  "Repositionnement de gouttières affaissées",
                  "Remplacement de tronçons endommagés",
                  "Réparation de coudes et raccords",
                  "Étanchéification de joints fuyants",
                ].map((item) => (
                  <div key={item} className="flex items-start gap-2 text-gray-600 text-sm">
                    <CheckCircle size={16} className="text-[#1A4731] flex-shrink-0 mt-0.5" />
                    {item}
                  </div>
                ))}
              </div>

              <h2 className="text-2xl font-bold text-gray-900 mb-4 mt-8">Matériaux de remplacement disponibles</h2>
              <div className="space-y-4">
                {[
                  {
                    mat: "PVC",
                    pros: "Économique, léger, résistant à la corrosion, large choix de couleurs",
                    prix: "15–25€/ml posé",
                  },
                  {
                    mat: "Aluminium",
                    pros: "Durable, recyclable, bonne résistance thermique, aspect moderne",
                    prix: "25–40€/ml posé",
                  },
                  {
                    mat: "Zinc",
                    pros: "Très longue durée de vie (50+ ans), esthétique traditionnel bruxellois",
                    prix: "35–55€/ml posé",
                  },
                  {
                    mat: "Cuivre",
                    pros: "Très haut de gamme, durée de vie exceptionnelle, patine naturelle",
                    prix: "Sur devis",
                  },
                ].map((m) => (
                  <div key={m.mat} className="border border-gray-200 rounded-xl p-4">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="font-bold text-gray-900">{m.mat}</h3>
                      <span className="text-[#F97316] font-semibold text-sm">{m.prix}</span>
                    </div>
                    <p className="text-gray-600 text-sm">{m.pros}</p>
                  </div>
                ))}
              </div>
              <p className="text-xs text-gray-400 mt-2">Prix indicatifs. Devis gratuit sur place selon accessibilité et linéaire.</p>

              <div className="mt-8 bg-green-50 border border-green-200 rounded-xl p-4">
                <h3 className="font-semibold text-[#1A4731] mb-2">Pour aller plus loin</h3>
                <p className="text-gray-600 text-sm mb-2">Découvrez notre guide sur les différents types de gouttières pour faire le bon choix :</p>
                <Link href="/types-gouttieres" className="text-[#F97316] text-sm font-semibold flex items-center gap-1">
                  Guide complet types de gouttières <ArrowRight size={14} />
                </Link>
                <p className="text-gray-600 text-sm mt-4 mb-2">Zinc, PVC, aluminium : quel matériau choisir lors d&apos;un remplacement ?</p>
                <Link href="/types-gouttieres" className="text-[#F97316] text-sm font-semibold flex items-center gap-1">
                  Comparatif zinc, PVC, aluminium <ArrowRight size={14} />
                </Link>
              </div>

              <h2 className="text-2xl font-bold text-gray-900 mb-4 mt-8">Nos communes d&apos;intervention</h2>
              <div className="grid grid-cols-3 gap-2">
                {communes.map((c) => (
                  <Link key={c.slug} href={`/communes/${c.slug}`} className="text-[#1A4731] hover:text-[#F97316] font-medium text-sm flex items-center gap-1">
                    <ArrowRight size={12} /> {c.name}
                  </Link>
                ))}
              </div>
            </div>

            <div className="space-y-6">
              <div className="bg-[#1A4731] text-white rounded-2xl p-6">
                <h3 className="font-bold text-lg mb-4">Tarifs réparation</h3>
                <div className="space-y-3 text-sm mb-5">
                  <div className="flex justify-between border-b border-white/20 pb-2">
                    <span className="text-gray-300">Réparation joint</span>
                    <span className="font-bold">40–80€</span>
                  </div>
                  <div className="flex justify-between border-b border-white/20 pb-2">
                    <span className="text-gray-300">Remplacement tronçon PVC</span>
                    <span className="font-bold">15–25€/ml</span>
                  </div>
                  <div className="flex justify-between border-b border-white/20 pb-2">
                    <span className="text-gray-300">Remplacement tronçon zinc</span>
                    <span className="font-bold">35–55€/ml</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-300">Descente pluviale</span>
                    <span className="font-bold">20–45€/ml</span>
                  </div>
                </div>
                <DevisCta className="flex items-center justify-center gap-2 bg-[#F97316] text-white font-bold px-4 py-3 rounded-lg w-full hover:bg-orange-500 transition-colors" />
              </div>

              <div className="bg-orange-50 border border-orange-200 rounded-xl p-4">
                <h3 className="font-semibold text-[#F97316] mb-2">Services associés</h3>
                <ul className="space-y-1.5 text-sm">
                  <li><Link href="/services/nettoyage-gouttieres" className="text-gray-700 hover:text-[#F97316]">→ Nettoyage gouttières</Link></li>
                  <li><Link href="/services/debouchage-gouttieres" className="text-gray-700 hover:text-[#F97316]">→ Débouchage urgence</Link></li>
                  <li><Link href="/services/demoussage-toiture" className="text-gray-700 hover:text-[#F97316]">→ Démoussage toiture</Link></li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="hidden md:block py-16 bg-gray-50">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-center text-gray-900 mb-8">Demander un devis réparation</h2>
          <div className="bg-white rounded-2xl p-6 shadow-sm">
            <ContactForm defaultIntervention="Réparation gouttières" />
          </div>
        </div>
      </section>
      <ServiceGuides service="reparation-gouttieres" title="Guides : fuites, gouttière qui penche, remplacement" />
    </>
  );
}
