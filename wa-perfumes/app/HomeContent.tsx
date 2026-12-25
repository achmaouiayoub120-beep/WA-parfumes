import HeroVideo from '@/components/HeroVideo';
import CinematicScroll from '@/components/sections/CinematicScroll';
import TrustBanner from '@/components/ui/TrustBanner';
import CollectionShowcase from '@/components/sections/CollectionShowcase';
import FinderBanner from '@/components/sections/FinderBanner';
import BestSellers from '@/components/sections/BestSellers';
import DiscoveryBand from '@/components/sections/DiscoveryBand';
import MenCollection from '@/components/sections/MenCollection';
import WomenCollection from '@/components/sections/WomenCollection';
import UnisexCollection from '@/components/sections/UnisexCollection';
import MaisonSection from '@/components/sections/MaisonSection';
import FaqSection from '@/components/sections/FaqSection';
import Footer from '@/components/sections/Footer';

export default function HomeContent() {
  return (
    <>
      <HeroVideo />
      <CinematicScroll />
      <section id="collections" aria-label="Nos collections">
        <CollectionShowcase />
      </section>
      <FinderBanner />
      <section id="best-sellers" aria-label="Nos best-sellers">
        <BestSellers />
      </section>
      <DiscoveryBand />
      <TrustBanner />
      <section id="homme" aria-label="Collection WA Signature pour homme">
        <MenCollection />
      </section>
      <section id="femme" aria-label="Collection WA Élégance pour femme">
        <WomenCollection />
      </section>
      <section id="unisexe" aria-label="Collection WA Unisexe">
        <UnisexCollection />
      </section>
      <section id="notre-maison" aria-label="Notre Maison">
        <MaisonSection />
      </section>
      <section id="faq" aria-label="Questions fréquentes">
        <FaqSection />
      </section>
      <Footer />
    </>
  );
}
