import type { Product } from '@/data/products/men';
import ProductCard from '@/components/ui/ProductCard';
import RevealOnScroll from '@/components/ui/RevealOnScroll';

export default function CatalogueSection({
  eyebrow,
  title,
  tagline,
  description,
  products,
}: {
  eyebrow: string;
  title: string;
  tagline: string;
  description: string;
  products: Product[];
}) {
  return (
    <div className="wa-container py-14 sm:py-16">
      <RevealOnScroll>
        <p className="wa-eyebrow">{eyebrow}</p>
        <div className="mt-3 flex flex-wrap items-end justify-between gap-3">
          <h2 className="wa-h2">
            WA {title}
          </h2>
          <p className="wa-serif text-[1.3rem] italic text-[var(--wa-gold-deep)]">{tagline}</p>
        </div>
        <p className="wa-lead mt-3 max-w-[640px]">{description}</p>
      </RevealOnScroll>
      <div className="mt-9 grid grid-cols-1 gap-5 min-[520px]:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {products.map((product, index) => (
          <RevealOnScroll key={product.slug} delay={(index % 4) * 80}>
            <ProductCard product={product} />
          </RevealOnScroll>
        ))}
      </div>
    </div>
  );
}
