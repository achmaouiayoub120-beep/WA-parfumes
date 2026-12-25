import { notFound, permanentRedirect } from 'next/navigation';
import { Metadata } from 'next';
import { getProductById, getAllProductSlugs } from '@/lib/products';
import { SITE_URL } from '@/lib/constants';
import ProductShowroom from './ProductShowroom';

// Une seule URL canonique par fiche : le slug du produit.
export async function generateStaticParams() {
  return getAllProductSlugs().map((id) => ({ id }));
}

const collectionLabel = (collection: string) =>
  collection === 'homme'
    ? 'WA Signature'
    : collection === 'unisexe'
      ? 'WA Unisexe'
      : 'WA Élégance';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const product = getProductById(id);
  if (!product) return { title: 'Parfum introuvable' };

  const url = `${SITE_URL}/product/${product.slug}`;
  return {
    title: `${product.name} — ${collectionLabel(product.collection)}`,
    description: `${product.description} Dès ${product.price} DH les ${product.volume}, paiement à la livraison partout au Maroc.`,
    alternates: { canonical: url },
    openGraph: {
      title: `${product.name} | WA PERFUMES`,
      description: product.description,
      url,
      type: 'website',
      images: [
        {
          url: product.image,
          alt: product.imageAlt || `Flacon ${product.name}, parfum WA PERFUMES`,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${product.name} | WA PERFUMES`,
      description: product.description,
      images: [product.image],
    },
  };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = getProductById(id);
  if (!product) notFound();
  // Anciennes URLs (id wa-sig-01, slug wa-signature-01) -> slug canonique.
  if (id !== product.slug) permanentRedirect(`/product/${product.slug}`);

  const productJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    description: product.description,
    image: `${SITE_URL}${product.image}`,
    brand: { '@type': 'Brand', name: 'WA PERFUMES' },
    category: collectionLabel(product.collection),
    offers: product.volumes.map((volume) => ({
      '@type': 'Offer',
      name: `${product.name} ${volume.size}`,
      price: volume.price,
      priceCurrency: 'MAD',
      availability: product.inStock
        ? 'https://schema.org/InStock'
        : 'https://schema.org/OutOfStock',
      url: `${SITE_URL}/product/${product.slug}`,
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }}
      />
      <ProductShowroom product={product} />
    </>
  );
}
