// ============================================================================
// WA PERFUMES — Collections Metadata
// ============================================================================

export interface Collection {
  id: string;
  name: string;
  slug: string;
  tagline: string;
  taglineFr: string;
  description: string;
  descriptionFr: string;
  gender: 'homme' | 'femme';
  bannerImage: string;
  accentColor: string;
  accentColorLight: string;
  productPrefix: string;
  productCount: number;
}

export const COLLECTIONS: Collection[] = [
  {
    id: 'homme',
    name: 'WA Signature',
    slug: 'homme',
    tagline: 'Sombre & Audacieux',
    taglineFr: 'Sombre & Audacieux',
    description:
      'La collection WA Signature incarne l\'essence de la masculinité moderne. Chaque fragrance est une déclaration audacieuse — composée de bois rares, d\'épices intenses et d\'accords fumés qui imposent le respect.',
    descriptionFr:
      'La collection WA Signature incarne l\'essence de la masculinité moderne. Chaque fragrance est une déclaration audacieuse — composée de bois rares, d\'épices intenses et d\'accords fumés qui imposent le respect.',
    gender: 'homme',
    bannerImage: '/images/collection-signature-v4.jpg',
    accentColor: '#D4AF37',
    accentColorLight: '#F0D96B',
    productPrefix: 'WA Signature',
    productCount: 13,
  },
  {
    id: 'femme',
    name: 'WA Élégance',
    slug: 'femme',
    tagline: 'Douce & Élégante',
    taglineFr: 'Douce & Élégante',
    description:
      'La collection WA Élégance célèbre l\'art de l\'allure féminine. Des floraux délicats aux gourmands enivrants, chaque création est un murmure de sophistication — intemporelle, raffinée et irrésistiblement captivante.',
    descriptionFr:
      'La collection WA Élégance célèbre l\'art de l\'allure féminine. Des floraux délicats aux gourmands enivrants, chaque création est un murmure de sophistication — intemporelle, raffinée et irrésistiblement captivante.',
    gender: 'femme',
    bannerImage: '/images/collection-elegance-v4.jpg',
    accentColor: '#C97B84',
    accentColorLight: '#E8A5AE',
    productPrefix: 'WA Élégance',
    productCount: 8,
  },
];

export function getCollectionBySlug(slug: string): Collection | undefined {
  return COLLECTIONS.find(c => c.slug === slug);
}

export function getCollectionById(id: string): Collection | undefined {
  return COLLECTIONS.find(c => c.id === id);
}
