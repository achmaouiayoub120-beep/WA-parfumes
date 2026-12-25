import { UNISEX_PRODUCTS } from '@/data/products/unisex';
import CatalogueSection from './CatalogueSection';

export default function UnisexCollection() {
  return (
    <CatalogueSection
      eyebrow="Collection Unisexe · 7 parfums"
      title="Unisexe"
      tagline="Liberté & Équilibre"
      description="Sept fragrances inspirées à porter librement, en 30, 50 et 100 ml dès 50 DH."
      products={UNISEX_PRODUCTS}
    />
  );
}
