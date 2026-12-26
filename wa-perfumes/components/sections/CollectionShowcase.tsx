import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import RevealOnScroll from '@/components/ui/RevealOnScroll';

const COLLECTIONS = [
  {
    name: 'Signature',
    tagline: 'Puissance & Caractère',
    detail: '13 parfums pour homme · dès 50 DH',
    image: '/images/collection-signature-v4.jpg',
    imageAlt: 'Flacon WA Signature dans une lumière dorée et minérale',
    href: '/collections/homme',
  },
  {
    name: 'Élégance',
    tagline: 'Douceur & Raffinement',
    detail: '8 parfums pour femme · dès 50 DH',
    image: '/images/collection-elegance-v4.jpg',
    imageAlt: 'Flacon WA Élégance entouré de fleurs roses',
    href: '/collections/femme',
  },
  {
    name: 'Unisexe',
    tagline: 'Liberté & Équilibre',
    detail: '11 parfums unisexes · dès 50 DH',
    image: '/images/collection-unisexe-v4.jpg',
    imageAlt: 'Flacon WA Unisexe dans une lumière claire et dorée',
    href: '/collections/unisexe',
  },
];

export default function CollectionShowcase() {
  return (
    <div className="wa-container py-10 sm:py-20">
      <RevealOnScroll>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="wa-h2">Nos Collections</h2>
            <p className="wa-lead mt-2">Trois univers. Une seule signature.</p>
          </div>
          <Link
            href="/#collections"
            className="flex min-h-[48px] items-center gap-2 text-sm font-semibold text-[var(--wa-ink)] underline-offset-4 hover:underline"
          >
            Voir toutes les collections <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </RevealOnScroll>

      <div className="mt-6 grid gap-4 sm:mt-9 sm:gap-5 md:grid-cols-3">
        {COLLECTIONS.map((collection, index) => (
          <RevealOnScroll key={collection.name} delay={index * 110}>
            <Link
              href={collection.href}
              className="group relative block overflow-hidden rounded-[1.6rem] shadow-[0_30px_60px_-28px_rgba(84,58,26,0.55)] focus-visible:outline-2"
              aria-label={`Découvrir la collection WA ${collection.name} — ${collection.tagline}`}
            >
              <div className="relative aspect-[16/10.5] sm:aspect-[4/3] md:aspect-[4/3.4] lg:aspect-[16/11]">
                <Image
                  src={collection.image}
                  alt={collection.imageAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.05]"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-[rgba(23,15,9,0.72)] via-[rgba(23,15,9,0.32)] to-transparent" />
                <div className="absolute inset-0 flex flex-col justify-center p-6 text-[#fbf4e7] sm:p-7">
                  <p className="wa-serif text-[1.35rem] leading-none">
                    WA
                  </p>
                  <h3 className="wa-serif mt-1 text-[2rem] font-medium leading-tight">{collection.name}</h3>
                  <p className="mt-1 text-sm text-[#f3e6cf]">{collection.tagline}</p>
                  <p className="mt-1 text-xs text-[#e8d7b8]">{collection.detail}</p>
                  <span className="mt-5 inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold">
                    Découvrir
                    <ArrowRight size={16} aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1.5" />
                  </span>
                </div>
              </div>
            </Link>
          </RevealOnScroll>
        ))}
      </div>
    </div>
  );
}
