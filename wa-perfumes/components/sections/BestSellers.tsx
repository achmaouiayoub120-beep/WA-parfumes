'use client';

import { useRef } from 'react';
import Link from 'next/link';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { ALL_PRODUCTS } from '@/lib/products';
import ProductCard from '@/components/ui/ProductCard';
import RevealOnScroll from '@/components/ui/RevealOnScroll';

/**
 * « Notre Sélection » : 6 parfums (2 par collection) parmi ceux marqués
 * isBestseller dans le catalogue. Aucun chiffre de vente n'est affiché
 * ni revendiqué : ce n'est pas un classement de ventes.
 */
export default function BestSellers() {
  const trackRef = useRef<HTMLDivElement>(null);
  const products = (['homme', 'femme', 'unisexe'] as const).flatMap((collection) =>
    ALL_PRODUCTS.filter((p) => p.collection === collection && p.isBestseller).slice(0, 2),
  );

  const scrollBy = (direction: 1 | -1) => {
    const track = trackRef.current;
    if (!track) return;
    track.scrollBy({ left: direction * Math.min(track.clientWidth * 0.85, 640), behavior: 'smooth' });
  };

  return (
    <div className="wa-container pb-10 sm:pb-20">
      <RevealOnScroll>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="wa-h2">Notre Sélection</h2>
            <p className="wa-lead mt-2">Six fragrances des trois collections, dès 50 DH les 30 ml.</p>
            <Link
              href="/#collections"
              className="mt-2 inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-[var(--wa-ink)] underline-offset-4 hover:underline"
            >
              Voir les collections <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => scrollBy(-1)}
              aria-label="Parfums précédents"
              className="flex min-h-[48px] min-w-[48px] items-center justify-center rounded-full border border-[rgba(27,20,14,0.25)] bg-[rgba(255,253,248,0.7)] text-[var(--wa-ink)] transition-transform hover:-translate-y-0.5 active:scale-95"
            >
              <ArrowLeft size={19} />
            </button>
            <button
              type="button"
              onClick={() => scrollBy(1)}
              aria-label="Parfums suivants"
              className="flex min-h-[48px] min-w-[48px] items-center justify-center rounded-full border border-[rgba(27,20,14,0.25)] bg-[rgba(255,253,248,0.7)] text-[var(--wa-ink)] transition-transform hover:-translate-y-0.5 active:scale-95"
            >
              <ArrowRight size={19} />
            </button>
          </div>
        </div>
      </RevealOnScroll>

      <RevealOnScroll delay={120}>
        <div
          ref={trackRef}
          className="wa-no-scrollbar -mx-[clamp(1.25rem,4vw,3.5rem)] mt-4 flex snap-x sm:mt-6 snap-mandatory gap-5 overflow-x-auto px-[clamp(1.25rem,4vw,3.5rem)] pb-4 pt-2"
          aria-label="Carrousel de notre sélection"
        >
          {products.map((product) => (
            <div key={product.slug} className="w-[76vw] max-w-[300px] shrink-0 snap-start sm:w-[300px]">
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      </RevealOnScroll>
    </div>
  );
}
