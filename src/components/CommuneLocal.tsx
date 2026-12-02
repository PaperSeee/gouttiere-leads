import Link from "next/link";
import { ArrowRight, BookOpen, Lightbulb, MapPin } from "lucide-react";
import { communes, getCommune } from "@/lib/communes";
import { blogPosts } from "@/lib/blog";
import { ServicesLinksRow } from "@/components/ServicesLinks";

/** Bloc « Nos conseils pour les habitants de … » + guides utiles, propre à chaque commune. */
export function CommuneConseils({ slug }: { slug: string }) {
  const c = getCommune(slug);
  const guides = c.guides
    .map((g) => blogPosts.find((p) => p.slug === g))
    .filter((p): p is (typeof blogPosts)[number] => Boolean(p));
  return (
    <section className="py-14 bg-[#F1F6F3]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-2 text-[#F97316] font-semibold text-sm uppercase tracking-wide mb-3">
          <Lightbulb size={16} /> Conseils locaux
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-5">Nos conseils pour les habitants {c.de}</h2>
        <div className="space-y-4 text-gray-600 leading-relaxed">
          {c.conseils.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
        {guides.length > 0 && (
          <div className="mt-8 rounded-2xl bg-gray-50 border border-gray-100 p-5">
            <p className="font-semibold text-gray-900 mb-3">Pour aller plus loin</p>
            <ul className="space-y-2">
              {guides.map((g) => (
                <li key={g.slug}>
                  <Link href={`/blog/${g.slug}`} className="inline-flex items-start gap-2 text-[#1A4731] hover:text-[#F97316] font-medium text-sm">
                    <BookOpen size={15} className="mt-0.5 shrink-0" />
                    {g.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}

/** Liens utiles sous les boutons d'appel : prix détaillés et contenu de la prestation. */
export function CommuneQuickLinks({ slug }: { slug: string }) {
  const c = getCommune(slug);
  const l = "font-semibold text-[#1A4731] underline decoration-[#F97316]/60 hover:text-[#F97316]";
  return (
    <p className="mt-3 text-sm text-gray-600">
      Avant de demander un devis à {c.name}, voyez les{" "}
      <Link href="/tarifs" className={l}>prix du nettoyage de gouttières</Link>, ce que comprend un{" "}
      <Link href="/services/nettoyage-gouttieres" className={l}>nettoyage complet</Link> et, pour les façades à corniche, le{" "}
      <Link href="/services/nettoyage-corniche" className={l}>nettoyage de corniche</Link>.{" "}
      Toiture verdie à {c.name} ? Le{" "}
      <Link href="/services/demoussage-toiture" className={l}>démoussage de toiture</Link> se combine avec le nettoyage des gouttières : précisez-le dans votre{" "}
      <a href="#devis" className={l}>demande de devis</a>.
    </p>
  );
}

/** Section longue propre à une commune : question locale + paragraphes, avec liens internes contextuels. */
export function CommuneDetail({ slug }: { slug: string }) {
  const d = getCommune(slug).detail;
  if (!d) return null;
  return (
    <section className="py-14 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-[#F97316] font-semibold text-sm uppercase tracking-wide mb-3">{d.kicker}</p>
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-5">{d.question}</h2>
        <div className="space-y-4 text-gray-600 leading-relaxed">
          {d.paragraphs.map((segments, i) => (
            <p key={i}>
              {segments.map((s, j) =>
                "link" in s ? (
                  <Link key={j} href={s.link.href} className="font-semibold text-[#1A4731] hover:text-[#F97316]">
                    {s.link.label}
                  </Link>
                ) : (
                  <span key={j}>{s.text}</span>
                )
              )}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}

/** Communes limitrophes réelles, avec ancres descriptives. */
export function NeighborCommunes({ slug }: { slug: string }) {
  const c = getCommune(slug);
  const neighbors = c.neighbors.map((n) => communes.find((x) => x.slug === n)!).filter(Boolean);
  return (
    <section className="py-8 bg-gray-50 border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-sm text-gray-600 mb-4">
          Cette page détaille l&apos;intervention à {c.name}. Pour le service dans toute la Région, voir notre page{" "}
          <Link href="/" className="font-semibold text-[#1A4731] underline hover:text-[#F97316]">nettoyage de gouttières à Bruxelles</Link>.
        </p>
        <p className="text-sm font-semibold text-gray-500 mb-3">Communes voisines {c.de}</p>
        <div className="flex flex-wrap gap-2">
          {neighbors.map((n) => (
            <Link key={n.slug} href={`/communes/${n.slug}`} className="inline-flex items-center gap-1.5 bg-white border border-gray-200 hover:border-[#1A4731] hover:text-[#1A4731] text-gray-600 rounded-lg px-3 py-2 text-sm font-medium transition-colors">
              <MapPin size={12} className="text-[#F97316]" />
              Nettoyage de gouttières à {n.name}
            </Link>
          ))}
          <Link href="/communes" className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1A4731] hover:text-[#F97316] px-3 py-2">
            Les 19 communes desservies <ArrowRight size={14} />
          </Link>
        </div>
        <div className="mt-6">
          <ServicesLinksRow titre={`Prestations à ${c.name}`} />
        </div>
      </div>
    </section>
  );
}
