import type { NextConfig } from "next";

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "X-XSS-Protection", value: "1; mode=block" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
];

const nextConfig: NextConfig = {
  compress: true,
  images: {
    minimumCacheTTL: 60 * 60 * 24 * 30,
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
    ],
  },
  async redirects() {
    return [
      // Tri à 90 jours (15/12/2026) : article fusionné dans la page qui répond à la même demande.
      { source: "/blog/preparer-gouttieres-automne-bruxelles", destination: "/blog/entretien-gouttieres-quand-faire", permanent: true },
      // Articles fusionnés dans la page qui couvre la même intention — 2026-09-23
      { source: "/blog/prix-nettoyage-gouttieres-bruxelles", destination: "/tarifs", permanent: true },
      { source: "/blog/materiaux-gouttieres-zinc-pvc-aluminium", destination: "/types-gouttieres", permanent: true },
      { source: "/blog/nettoyage-gouttieres-bruxelles-guide-complet", destination: "/", permanent: true },
      // Ancienne URL devenue 404 (vue par Google), redirigée vers l'article équivalent — 2026-10-04
      { source: "/blog/gouttieres-copropriete-bruxelles-qui-paie-entretien", destination: "/blog/gouttieres-copropriete-bruxelles", permanent: true },
    ];
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: securityHeaders,
      },
      {
        source: "/_next/static/(.*)",
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
      },
      {
        source: "/fonts/(.*)",
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
      },
      {
        source: "/(favicon\\.svg|logo\\.svg|opengraph-image)",
        headers: [{ key: "Cache-Control", value: "public, max-age=86400, stale-while-revalidate=604800" }],
      },
    ];
  },
};

export default nextConfig;
