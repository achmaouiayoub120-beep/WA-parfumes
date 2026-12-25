import type { Metadata } from 'next';
import LegalPage from '@/components/sections/LegalPage';
import { SITE_URL, WHATSAPP_DISPLAY } from '@/lib/constants';

export const metadata: Metadata = {
  title: 'Mentions légales',
  description: 'Mentions légales de WA PERFUMES : éditeur, contact et propriété intellectuelle.',
  alternates: { canonical: `${SITE_URL}/mentions-legales` },
};

export default function MentionsLegalesPage() {
  return (
    <LegalPage
      title="Mentions légales"
      intro="Informations relatives au site WA PERFUMES."
      sections={[
        {
          title: 'Éditeur du site',
          paragraphs: [
            'Ce site est édité sous le nom commercial WA PERFUMES.',
            // À compléter par l'exploitant avant mise en production :
            // raison sociale, forme juridique, adresse, ICE et registre de commerce.
            "Les informations d'identification de l'exploitant (raison sociale, adresse et identifiants d'immatriculation) seront publiées sur cette page.",
            `Contact : WhatsApp ${WHATSAPP_DISPLAY}.`,
          ],
        },
        {
          title: 'Hébergement',
          paragraphs: ['Ce site est hébergé par Vercel Inc.'],
        },
        {
          title: 'Parfums inspirés — absence d’affiliation',
          paragraphs: [
            "WA PERFUMES propose des parfums dont les profils olfactifs sont inspirés de fragrances connues. Ces produits ne sont pas les produits originaux des marques citées à titre de référence olfactive.",
            "WA PERFUMES n'est affilié à aucune de ces marques, n'est ni sponsorisé ni approuvé par elles. Toutes les marques citées appartiennent à leurs propriétaires respectifs.",
          ],
        },
        {
          title: 'Propriété intellectuelle',
          paragraphs: [
            "Les textes, visuels et éléments graphiques propres à WA PERFUMES présentés sur ce site ne peuvent être reproduits sans autorisation préalable.",
          ],
        },
      ]}
    />
  );
}
