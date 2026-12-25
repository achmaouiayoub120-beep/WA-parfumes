import type { Metadata } from 'next';
import PackDiscoverySection from '@/components/sections/PackDiscoverySection';
import { OG_IMAGE, SITE_URL } from '@/lib/constants';
import Footer from '@/components/sections/Footer';
import Image from 'next/image';

export const metadata: Metadata = {
  title: 'Discovery Box 5×30 ml — 199 DH',
  description:
    'Composez votre coffret découverte : 5 parfums WA PERFUMES au choix en 30 ml pour 199 DH, paiement à la livraison partout au Maroc.',
  alternates: { canonical: `${SITE_URL}/pack-decouverte` },
  openGraph: {
    title: 'Discovery Box 5×30 ml — 199 DH | WA PERFUMES',
    description: '5 parfums au choix en 30 ml pour 199 DH, paiement à la livraison.',
    url: `${SITE_URL}/pack-decouverte`,
    images: [{ url: '/images/discovery-box.jpg', alt: 'Discovery Box WA PERFUMES, cinq flacons de 30 ml' }],
  },
  twitter: { card: 'summary_large_image', images: [OG_IMAGE] },
};

export default function PackDecouvertePage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative pt-32 pb-16 px-4">
        <div className="container mx-auto max-w-4xl text-center relative z-10">
          <p className="editorial-subtitle text-[var(--color-violet)] mb-4">Discovery Box</p>
          <h1 className="wa-serif text-5xl font-medium text-[var(--wa-ink)] mb-6 md:text-7xl">
            Explorez cinq univers.
            <br />
            <em className="italic text-[var(--wa-gold-deep)]">Trouvez votre signature.</em>
          </h1>
          <p className="body-large text-[var(--color-text-muted)] max-w-2xl mx-auto mb-8">
            Sélectionnez 5 créations parmi les collections WA Signature, WA Élégance et WA Unisexe pour composer votre coffret découverte sur mesure.
          </p>
          <div className="inline-block bg-[var(--color-bg)] border border-[var(--color-accent-violet-muted)] px-8 py-3 rounded-full text-[var(--color-violet)] font-medium tracking-wide">
            5 × 30ml — 199 DH
          </div>
          <p className="mt-6 text-sm text-[var(--color-text-muted)]">
            Paiement à la livraison · Livraison partout au Maroc · Retours sous
            14 jours (produit non ouvert et scellé)
          </p>
          <div className="relative mx-auto mt-10 aspect-[16/9] w-full max-w-2xl overflow-hidden rounded-[1.8rem] shadow-[0_30px_60px_-28px_rgba(84,58,26,0.55)]">
            <Image
              src="/images/discovery-box.jpg"
              alt="Discovery Box WA PERFUMES, cinq flacons de 30 ml"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 672px"
              priority
            />
          </div>
        </div>
      </section>

      {/* Selector Section (reused) */}
      <PackDiscoverySection variant="fullscreen" />
      <Footer />
    </div>
  );
}
