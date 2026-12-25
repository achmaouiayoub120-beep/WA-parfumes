'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Heart, ShoppingBag } from 'lucide-react';
import { useCartStore } from '@/store/useCartStore';
import { useFavoritesStore } from '@/store/useFavoritesStore';
import { useUIStore } from '@/store/useUIStore';
import type { Product as CatalogProduct } from '@/data/products/men';
import { getCardNotes } from '@/lib/olfactory';
import { useMounted } from '@/hooks/useMounted';

export type Product = CatalogProduct;

export const COLLECTION_LABEL: Record<Product['collection'], string> = {
  homme: 'WA Signature',
  femme: 'WA Élégance',
  unisexe: 'WA Unisexe',
};

/** Carte produit maquette : claire, arrondie, cœur favori, panier rond noir. */
export default function ProductCard({ product }: { product: Product }) {
  const addItem = useCartStore((s) => s.addItem);
  const openCart = useUIStore((s) => s.openCart);
  const toggleFavorite = useFavoritesStore((s) => s.toggle);
  const mounted = useMounted();
  const rawIsFavorite = useFavoritesStore((s) => s.slugs.includes(product.slug));
  const isFavorite = mounted && rawIsFavorite;

  const firstVolume = product.volumes[0];
  const notes = getCardNotes(product, 3);

  return (
    <article className="wa-card group relative flex h-full flex-col overflow-hidden">
      <div className="relative aspect-[4/4.4] overflow-hidden bg-[#f3e5cd]">
        <Link href={`/product/${product.slug}`} aria-label={`Voir ${product.name}`} className="absolute inset-0">
          <Image
            src={product.image}
            alt={product.imageAlt || `Flacon ${product.name}, parfum WA PERFUMES`}
            fill
            sizes="(max-width: 640px) 46vw, (max-width: 1024px) 31vw, 300px"
            className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.05]"
          />
        </Link>
        <button
          type="button"
          onClick={() => toggleFavorite(product.slug)}
          aria-pressed={isFavorite}
          aria-label={isFavorite ? `Retirer ${product.name} des favoris` : `Ajouter ${product.name} aux favoris`}
          className="absolute right-2.5 top-2.5 z-10 flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full bg-[rgba(255,253,248,0.82)] text-[var(--wa-ink)] backdrop-blur transition-transform active:scale-90"
        >
          <Heart size={19} strokeWidth={1.8} fill={isFavorite ? 'currentColor' : 'none'} />
        </button>
        {notes.length > 0 && (
          <p className="pointer-events-none absolute inset-x-3 bottom-3 hidden flex-wrap gap-1.5 opacity-0 transition-all duration-500 group-hover:opacity-100 md:flex">
            {notes.map((note) => (
              <span
                key={note}
                className="rounded-full bg-[rgba(255,253,248,0.88)] px-2.5 py-1 text-[0.7rem] font-semibold uppercase tracking-[0.12em] text-[#57493a] backdrop-blur"
              >
                {note}
              </span>
            ))}
          </p>
        )}
      </div>

      <div className="wa-card-body flex flex-1 items-end justify-between gap-3">
        <div className="min-w-0">
          <h3 className="wa-serif text-[1.22rem] font-semibold leading-tight text-[var(--wa-ink)]">
            <Link href={`/product/${product.slug}`} className="flex min-h-[45px] items-center hover:underline hover:underline-offset-4">
              {product.name}
            </Link>
          </h3>
          <p className="mt-0.5 text-[0.78rem] text-[var(--color-text-muted)]">{COLLECTION_LABEL[product.collection]}</p>
          {product.inspiredBy && (
            <p className="mt-0.5 line-clamp-2 text-[0.74rem] italic leading-snug text-[#8a6d3b]">Inspiré de {product.inspiredBy}</p>
          )}
          <p className="mt-1.5 text-[0.95rem] font-bold text-[var(--wa-ink)]">
            dès {firstVolume.price} DH · {firstVolume.size}
          </p>
          <p className="mt-0.5 text-[0.72rem] font-medium text-[var(--color-text-muted)]">
            {product.volumes.map((v) => `${v.size} — ${v.price} DH`).join(' · ')}
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            addItem(product, firstVolume.size, firstVolume.price);
            openCart();
          }}
          aria-label={`Ajouter ${product.name} ${firstVolume.size} au panier — ${firstVolume.price} DH`}
          className="flex min-h-[48px] min-w-[48px] shrink-0 items-center justify-center rounded-full bg-[var(--wa-ink)] text-[#fbf4e7] shadow-[0_14px_28px_-12px_rgba(23,19,16,0.6)] transition-transform duration-300 hover:-translate-y-0.5 active:scale-95"
        >
          <ShoppingBag size={19} strokeWidth={1.8} />
        </button>
      </div>
    </article>
  );
}
