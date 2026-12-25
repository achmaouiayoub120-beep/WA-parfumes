import type { Metadata } from 'next';
import { OG_IMAGE, SITE_URL } from '@/lib/constants';

export const metadata: Metadata = {
  title: 'Trouver mon parfum',
  description:
    'Répondez à trois questions et découvrez le parfum WA PERFUMES adapté à vos goûts : collections homme, femme et unisexe, dès 50 DH.',
  alternates: { canonical: `${SITE_URL}/finder` },
  openGraph: {
    title: 'Trouver mon parfum | WA PERFUMES',
    description:
      'Trois questions pour trouver votre signature olfactive parmi les collections WA PERFUMES.',
    url: `${SITE_URL}/finder`,
    images: [{ url: OG_IMAGE, alt: 'WA PERFUMES — parfums inspirés, dès 50 DH' }],
  },
};

export default function FinderLayout({ children }: { children: React.ReactNode }) {
  return children;
}
