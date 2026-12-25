import HeroVideo from '@/components/HeroVideo';
import CollectionShowcase from '@/components/sections/CollectionShowcase';
import BestSellers from '@/components/sections/BestSellers';
import FinderBanner from '@/components/sections/FinderBanner';
import DiscoveryBand from '@/components/sections/DiscoveryBand';
import MaisonSection from '@/components/sections/MaisonSection';
import FaqSection from '@/components/sections/FaqSection';
import ContactSection from '@/components/sections/ContactSection';
import Footer from '@/components/sections/Footer';

/**
 * Homepage courte : hero → collections → sélection (6) → finder →
 * discovery → Notre Maison → FAQ. Le catalogue complet vit sur
 * /collections/homme, /collections/femme et /collections/unisexe.
 */
export default function HomeContent() {
  return (
    <>
      <HeroVideo />
      <section id="collections" aria-label="Nos collections">
        <CollectionShowcase />
      </section>
      <section id="selection" aria-label="Notre sélection de parfums">
        <BestSellers />
      </section>
      <FinderBanner />
      <DiscoveryBand />
      <section id="notre-maison" aria-label="Notre Maison">
        <MaisonSection />
      </section>
      <section id="faq" aria-label="Questions fréquentes">
        <FaqSection />
      </section>
      <ContactSection />
      <Footer />
    </>
  );
}
