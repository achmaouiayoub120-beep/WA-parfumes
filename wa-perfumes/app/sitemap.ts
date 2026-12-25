import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/constants';
import { ALL_PRODUCTS } from '@/lib/products';

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages: MetadataRoute.Sitemap = [
    { url: `${SITE_URL}/`, changeFrequency: 'weekly', priority: 1 },
    { url: `${SITE_URL}/collections/homme`, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${SITE_URL}/collections/femme`, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${SITE_URL}/collections/unisexe`, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${SITE_URL}/pack-decouverte`, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${SITE_URL}/finder`, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${SITE_URL}/contact`, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${SITE_URL}/mentions-legales`, changeFrequency: 'yearly', priority: 0.3 },
    { url: `${SITE_URL}/cgv`, changeFrequency: 'yearly', priority: 0.3 },
    { url: `${SITE_URL}/confidentialite`, changeFrequency: 'yearly', priority: 0.3 },
  ];
  const productPages: MetadataRoute.Sitemap = ALL_PRODUCTS.map((product) => ({
    url: `${SITE_URL}/product/${product.slug}`,
    changeFrequency: 'weekly',
    priority: 0.8,
  }));
  return [...staticPages, ...productPages];
}
