import { MEN_PRODUCTS } from '@/data/products/men';
import { WOMEN_PRODUCTS } from '@/data/products/women';
import { UNISEX_PRODUCTS } from '@/data/products/unisex';
import type { Product } from '@/data/products/men';

export const PACK_DISCOVERY_PRICE = 199;

export const ALL_PRODUCTS: Product[] = [
  ...MEN_PRODUCTS,
  ...WOMEN_PRODUCTS,
  ...UNISEX_PRODUCTS,
];

/** Ancien slug public (avant refonte) -> produit, pour redirection 308. */
function legacySlug(product: Product): string {
  const prefix =
    product.collection === 'homme'
      ? 'wa-signature'
      : product.collection === 'femme'
        ? 'wa-elegance'
        : 'wa-unisexe';
  return `${prefix}-${product.number}`;
}

export function getProductBySlug(slug: string): Product | undefined {
  return ALL_PRODUCTS.find((p) => p.slug === slug);
}

/**
 * Résout un paramètre d'URL : slug canonique, ancien id (wa-sig-01…)
 * ou ancien slug (wa-signature-01…). Les appelants publics doivent
 * rediriger vers le slug canonique quand le paramètre n'en est pas un.
 */
export function getProductById(id: string): Product | undefined {
  return ALL_PRODUCTS.find(
    (p) => p.slug === id || p.id === id || legacySlug(p) === id,
  );
}

export function getAllProductSlugs(): string[] {
  return ALL_PRODUCTS.map((p) => p.slug);
}

/** @deprecated Utiliser getAllProductSlugs : une seule URL par fiche. */
export function getAllProductIds(): string[] {
  return getAllProductSlugs();
}
