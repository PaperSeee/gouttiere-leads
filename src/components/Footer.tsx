import DevisCta from "@/components/DevisCta";
import Link from "next/link";
import Logo from "./Logo";
import { Phone, Mail, MapPin, Shield, Award, Clock, Droplets } from "lucide-react";

const communes = [
  { name: "Anderlecht", slug: "anderlecht" },
  { name: "Auderghem", slug: "auderghem" },
  { name: "Berchem-Sainte-Agathe", slug: "berchem-sainte-agathe" },
  { name: "Bruxelles-Ville", slug: "bruxelles" },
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

export default function Footer() {
  return (
    <footer className="bg-brand text-gray-300">
      {/* Trust badges */}
      <div className="border-b border-green-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
            <div className="flex flex-col items-center gap-2">
              <Shield size={24} className="text-accent" />
              <span className="text-sm font-semibold text-white">Mise en relation</span>
              <span className="text-xs">Gratuite, sans engagement</span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <Award size={24} className="text-accent" />
              <span className="text-sm font-semibold text-white">Prix annoncé</span>
              <span className="text-xs">Avant l&apos;intervention</span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <Clock size={24} className="text-accent" />
              <span className="text-sm font-semibold text-white">19 communes</span>
              <span className="text-xs">Région bruxelloise</span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <Droplets size={24} className="text-accent" />
              <span className="text-sm font-semibold text-white">Devis gratuit</span>
              <span className="text-xs">Sans engagement</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* NAP */}
          <div>
            <div className="mb-4">
              <Logo tone="light" />
            </div>
            <p className="text-sm mb-4 text-gray-400">
              Mise en relation gratuite avec un professionnel indépendant du nettoyage de
              gouttières, dans les 19 communes de Bruxelles. Devis gratuit.
            </p>
            <address className="not-italic space-y-2 text-sm">
              <div className="flex items-start gap-2">
                <MapPin size={16} className="text-accent mt-0.5 flex-shrink-0" />
                <span>Bruxelles, Belgique</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone size={16} className="text-accent flex-shrink-0" />
                <DevisCta className="hover:text-white transition-colors" />
              </div>
              <div className="flex items-center gap-2">
                <Mail size={16} className="text-accent flex-shrink-0" />
                <a
                  href="mailto:contact@nettoyage-gouttieres-bruxelles.be"
                  className="hover:text-white transition-colors text-xs"
                >
                  contact@nettoyage-gouttieres-bruxelles.be
                </a>
              </div>
            </address>
          </div>

          {/* Communes */}
          <div>
            <h3 className="text-white font-semibold mb-4">Nos communes</h3>
            <ul className="space-y-1.5 text-sm">
              {communes.map((c) => (
                <li key={c.slug}>
                  <Link
                    href={`/communes/${c.slug}`}
                    className="hover:text-accent transition-colors py-1 block"
                  >
                    Gouttières {c.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-white font-semibold mb-4">Nos services</h3>
            <ul className="space-y-1.5 text-sm">
              <li>
                <Link href="/services/nettoyage-gouttieres" className="hover:text-accent transition-colors">
                  Nettoyage gouttières
                </Link>
              </li>
              <li>
                <Link href="/services/debouchage-gouttieres" className="hover:text-accent transition-colors">
                  Débouchage urgence
                </Link>
              </li>
              <li>
                <Link href="/services/reparation-gouttieres" className="hover:text-accent transition-colors">
                  Réparation / remplacement
                </Link>
              </li>
              <li>
                <Link href="/services/demoussage-toiture" className="hover:text-accent transition-colors">
                  Démoussage toiture
                </Link>
              </li>
              <li>
                <Link href="/services/nettoyage-corniche" className="hover:text-accent transition-colors">
                  Nettoyage de corniche
                </Link>
              </li>
              <li>
                <Link href="/services/nettoyage-toiture" className="hover:text-accent transition-colors">
                  Nettoyage de toiture
                </Link>
              </li>
              <li>
                <Link href="/services/protection-gouttieres" className="hover:text-accent transition-colors">
                  Protection anti-feuilles
                </Link>
              </li>
              <li>
                <Link href="/services/contrat-entretien-gouttieres" className="hover:text-accent transition-colors">
                  Contrat d&apos;entretien annuel
                </Link>
              </li>
              <li>
                <Link href="/types-gouttieres" className="hover:text-accent transition-colors">
                  Types de gouttières
                </Link>
              </li>
              <li>
                <Link href="/tarifs" className="hover:text-accent transition-colors">
                  Tarifs
                </Link>
              </li>
              <li>
                <Link href="/faq" className="hover:text-accent transition-colors">
                  FAQ
                </Link>
              </li>
            </ul>
          </div>

          {/* Informations */}
          <div>
            <h3 className="text-white font-semibold mb-4">Informations</h3>
            <ul className="space-y-1.5 text-sm">
              <li>
                <Link href="/a-propos" className="hover:text-accent transition-colors">
                  À propos
                </Link>
              </li>
              <li>
                <Link href="/blog" className="hover:text-accent transition-colors">
                  Blog & Conseils
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-accent transition-colors">
                  Contact
                </Link>
              </li>
              <li>
                <Link href="/mentions-legales" className="hover:text-accent transition-colors">
                  Mentions légales
                </Link>
              </li>
              <li>
                <Link href="/confidentialite" className="hover:text-accent transition-colors">
                  Politique de confidentialité
                </Link>
              </li>
            </ul>
            <div className="mt-6 p-3 bg-brand-deep rounded-lg text-sm">
              <p className="text-white font-semibold">Horaires</p>
              <p className="text-xs mt-1">Lun–Ven : 7h30–18h</p>
              <p className="text-xs">Sam : 8h–14h</p>
              <p className="text-xs text-accent font-medium mt-1">
                Débouchage : délai annoncé au téléphone
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-green-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row justify-between items-center gap-2 text-xs text-gray-500">
          <p>
            © {new Date().getFullYear()} Nettoyage Gouttières Bruxelles. Tous droits réservés.
          </p>
          <div className="flex gap-4">
            <Link href="/mentions-legales" className="hover:text-gray-300">
              Mentions légales
            </Link>
            <Link href="/confidentialite" className="hover:text-gray-300">
              Confidentialité
            </Link>
            <Link href="/contact" className="hover:text-gray-300">
              Contact
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
