import type { NextConfig } from "next";

/**
 * Headers de sécurité. CSP volontairement prudente : le site utilise des
 * styles inline (animations, thème) et un script inline d'initialisation
 * du thème, d'où 'unsafe-inline' pour script/style — à durcir avec des
 * nonces dans un second temps plutôt que de casser le site.
 * Aucune origine de développement personnelle n'est autorisée.
 */
const securityHeaders = [
  {
    key: "Content-Security-Policy",
    value: [
      "default-src 'self'",
      "script-src 'self' 'unsafe-inline'",
      "style-src 'self' 'unsafe-inline'",
      "img-src 'self' data: blob:",
      "font-src 'self' data:",
      "connect-src 'self'",
      "media-src 'self'",
      "object-src 'none'",
      "base-uri 'self'",
      "form-action 'self'",
      "frame-ancestors 'none'",
    ].join("; "),
  },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), payment=()",
  },
  {
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains; preload",
  },
];

const nextConfig: NextConfig = {
  experimental: {
    optimizePackageImports: ["lucide-react"],
  },
  images: {
    minimumCacheTTL: 31536000,
    formats: ["image/avif", "image/webp"],
    qualities: [60, 70, 75, 80, 85, 90, 100],
  },
  async redirects() {
    // Stronger With You Intensely retiré du catalogue : remplacé par Absolutely.
    return [
      { source: "/product/ambre-intense", destination: "/product/ambre-royal", permanent: true },
      { source: "/product/wa-sig-01", destination: "/product/ambre-royal", permanent: true },
      { source: "/product/wa-signature-01", destination: "/product/ambre-royal", permanent: true },
    ];
  },
  async headers() {
    return [
      { source: "/:path*", headers: securityHeaders },
      {
        source: "/videos/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
      },
      {
        source: "/images/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=604800, stale-while-revalidate=86400" }],
      },
    ];
  },
};

export default nextConfig;
