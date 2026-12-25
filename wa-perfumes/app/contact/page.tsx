import type { Metadata } from 'next';
import ContactSection from '@/components/sections/ContactSection';
import Footer from '@/components/sections/Footer';
import { INSTAGRAM_HANDLE, SITE_URL, WHATSAPP_DISPLAY } from '@/lib/constants';

export const metadata: Metadata = {
  title: 'Contact',
  description: `Contactez WA PERFUMES sur WhatsApp au ${WHATSAPP_DISPLAY} pour un conseil ou une commande, et suivez ${INSTAGRAM_HANDLE} sur Instagram. Paiement à la livraison, livraison partout au Maroc.`,
  alternates: { canonical: `${SITE_URL}/contact` },
  openGraph: {
    title: 'Contact | WA PERFUMES',
    description: `WhatsApp ${WHATSAPP_DISPLAY} · Instagram ${INSTAGRAM_HANDLE}. Conseil, commande et confirmation directe.`,
    url: `${SITE_URL}/contact`,
    type: 'website',
    locale: 'fr_MA',
  },
};

export default function ContactPage() {
  return (
    <>
      <ContactSection page />
      <Footer />
    </>
  );
}
