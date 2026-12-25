import type { Metadata } from 'next';
import HomeContent from './HomeContent';

export const metadata: Metadata = {
  // Titre absolu : évite le doublon avec le template du layout.
  title: { absolute: 'WA PERFUMES — Le parfum devient une signature' },
  description:
    'Parfums inspirés pour homme, femme et unisexe dès 50 DH les 30 ml. Pack Découverte 5×30 ml à 199 DH, paiement à la livraison, livraison partout au Maroc.',
};

export default function HomePage() {
  return <HomeContent />;
}
