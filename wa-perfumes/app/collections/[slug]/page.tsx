import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { MEN_PRODUCTS } from '@/data/products/men';
import { WOMEN_PRODUCTS } from '@/data/products/women';
import { UNISEX_PRODUCTS } from '@/data/products/unisex';
import type { Product } from '@/data/products/men';
import { SITE_URL } from '@/lib/constants';
import CollectionGrid from '@/components/sections/CollectionGrid';
import Footer from '@/components/sections/Footer';

interface CollectionPageData {
  slug: string;
  eyebrow: string;
  title: string;
  tagline: string;
  description: string;
  image: string;
  imageAlt: string;
  products: Product[];
}

const COLLECTION_PAGES: CollectionPageData[] = [
  {
    slug: 'homme',
    eyebrow: 'Collection Homme · 13 parfums',
    title: 'WA Signature',
    tagline: 'Puissance & Caractère',
    description:
      'Treize fragrances inspirées, boisées, épicées et ambrées, en 30, 50 et 100 ml dès 50 DH.',
    image: '/images/collection-signature-v4.jpg',
    imageAlt: 'Flacon WA PERFUMES Signature dans une lumière dorée et minérale',
    products: MEN_PRODUCTS,
  },
  {
    slug: 'femme',
    eyebrow: 'Collection Femme · 8 parfums',
    title: 'WA Élégance',
    tagline: 'Douceur & Raffinement',
    description:
      'Huit fragrances inspirées, florales, fruitées et gourmandes, en 30, 50 et 100 ml dès 50 DH.',
    image: '/images/collection-elegance-v4.jpg',
    imageAlt: 'Flacon WA PERFUMES Élégance entouré de fleurs roses',
    products: WOMEN_PRODUCTS,
  },
  {
    slug: 'unisexe',
    eyebrow: 'Collection Unisexe · 11 parfums',
    title: 'WA Unisexe',
    tagline: 'Liberté & Équilibre',
    description:
      'Onze fragrances inspirées à porter librement, en 30, 50 et 100 ml dès 50 DH.',
    image: '/images/collection-unisexe-v4.jpg',
    imageAlt: 'Flacon WA PERFUMES Unisexe dans une lumière claire et dorée',
    products: UNISEX_PRODUCTS,
  },
];

const getCollection = (slug: string) =>
  COLLECTION_PAGES.find((c) => c.slug === slug);

export function generateStaticParams() {
  return COLLECTION_PAGES.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const collection = getCollection(slug);
  if (!collection) return { title: 'Collection introuvable' };

  const url = `${SITE_URL}/collections/${collection.slug}`;
  return {
    title: `${collection.title} — ${collection.tagline}`,
    description: `${collection.description} Paiement à la livraison partout au Maroc.`,
    alternates: { canonical: url },
    openGraph: {
      title: `${collection.title} | WA PERFUMES`,
      description: collection.description,
      url,
      type: 'website',
      images: [{ url: collection.image, alt: collection.imageAlt }],
    },
  };
}

export default async function CollectionPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const collection = getCollection(slug);
  if (!collection) notFound();

  const others = COLLECTION_PAGES.filter((c) => c.slug !== collection.slug);

  return (
    <>
      <main className="wa-container pb-20 pt-24 sm:pt-32">
        <nav
          aria-label="Fil d’Ariane"
          className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[0.72rem] uppercase tracking-[0.22em] text-[var(--color-text-muted)]"
        >
          <Link href="/" className="flex min-h-[44px] items-center hover:underline hover:underline-offset-4">
            Accueil
          </Link>
          <span aria-hidden="true" className="opacity-50">/</span>
          <Link href="/#collections" className="flex min-h-[44px] items-center hover:underline hover:underline-offset-4">
            Collections
          </Link>
          <span aria-hidden="true" className="opacity-50">/</span>
          <span aria-current="page" className="flex min-h-[44px] items-center text-[var(--wa-ink)]">
            {collection.title}
          </span>
        </nav>

        <div className="relative mt-2 overflow-hidden rounded-[1.8rem] shadow-[0_30px_60px_-28px_rgba(84,58,26,0.55)]">
          <div className="relative aspect-[16/7] sm:aspect-[21/9]">
            <Image
              src={collection.image}
              alt={collection.imageAlt}
              fill
              priority
              sizes="(max-width: 768px) 92vw, 1200px"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[rgba(23,15,9,0.78)] via-[rgba(23,15,9,0.38)] to-transparent" />
            <div className="absolute inset-0 flex flex-col justify-center p-5 text-[#fbf4e7] sm:p-10">
              <p className="text-[0.72rem] font-semibold uppercase tracking-[0.3em] text-[#e8d7b8]">
                {collection.eyebrow}
              </p>
              <h1 className="wa-serif mt-1 text-[2rem] font-medium leading-tight sm:mt-2 sm:text-[3.4rem]">
                {collection.title}
              </h1>
              <p className="wa-serif mt-0.5 text-[1.05rem] italic text-[#f3e6cf] sm:mt-1 sm:text-[1.25rem]">
                {collection.tagline}
              </p>
              <p className="mt-3 hidden max-w-[460px] text-sm leading-relaxed text-[#f3e6cf] sm:block">
                {collection.description}
              </p>
            </div>
          </div>
        </div>

        <p className="wa-lead mt-4 hidden max-w-[640px]">{collection.description}</p>

        <div className="mt-4 sm:mt-8">
          <CollectionGrid products={collection.products} />
        </div>

        <nav aria-label="Autres collections" className="mt-16 flex flex-wrap gap-3">
          {others.map((other) => (
            <Link key={other.slug} href={`/collections/${other.slug}`} className="wa-btn-ghost">
              Découvrir {other.title}
            </Link>
          ))}
          <Link href="/pack-decouverte" className="wa-btn-dark">
            Discovery Box — 5 × 30 ml · 199 DH
          </Link>
        </nav>
      </main>
      <Footer />
    </>
  );
}
