import { WOMEN_PRODUCTS } from '@/data/products/women';
import CatalogueSection from './CatalogueSection';

export default function WomenCollection() {
  return (
    <CatalogueSection
      eyebrow="Collection Femme · 9 parfums"
      title="Élégance"
      tagline="Douceur & Raffinement"
      description="Neuf fragrances inspirées, florales, fruitées et gourmandes, en 30, 50 et 100 ml dès 50 DH."
      products={WOMEN_PRODUCTS}
    />
  );
}
