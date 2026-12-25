import { MEN_PRODUCTS } from '@/data/products/men';
import CatalogueSection from './CatalogueSection';

export default function MenCollection() {
  return (
    <CatalogueSection
      eyebrow="Collection Homme · 13 parfums"
      title="Signature"
      tagline="Puissance & Caractère"
      description="Treize fragrances inspirées, boisées, épicées et ambrées, en 30, 50 et 100 ml dès 50 DH."
      products={MEN_PRODUCTS}
    />
  );
}
