import type { Metadata } from 'next';
import LegalPage from '@/components/sections/LegalPage';
import { SITE_URL, WHATSAPP_DISPLAY } from '@/lib/constants';

export const metadata: Metadata = {
  title: 'Politique de confidentialité',
  description:
    'Comment WA PERFUMES traite les données personnelles collectées lors d’une commande : nom, téléphone, ville et adresse de livraison.',
  alternates: { canonical: `${SITE_URL}/confidentialite` },
};

export default function ConfidentialitePage() {
  return (
    <LegalPage
      title="Politique de confidentialité"
      intro="Les données que nous collectons, pourquoi, et comment exercer vos droits."
      sections={[
        {
          title: 'Données collectées',
          paragraphs: [
            'Lors d’une commande, nous collectons votre nom, votre numéro de téléphone, votre ville et votre adresse de livraison, ainsi que le détail des produits commandés.',
            'Votre panier est conservé dans le stockage local de votre navigateur afin de le retrouver lors de votre prochaine visite.',
          ],
        },
        {
          title: 'Finalité et destinataires',
          paragraphs: [
            'Ces données servent uniquement au traitement et à la livraison de votre commande. Elles sont enregistrées dans notre outil de suivi des commandes (Google Sheets) et transmises via WhatsApp lorsque vous envoyez le message de confirmation.',
            'Nous ne vendons pas vos données personnelles.',
          ],
        },
        {
          title: 'Conservation',
          paragraphs: [
            'Les données de commande sont conservées le temps nécessaire au traitement de la commande et au suivi de la relation client.',
          ],
        },
        {
          title: 'Vos droits',
          paragraphs: [
            `Conformément à la loi marocaine n° 09-08 relative à la protection des données personnelles, vous pouvez demander l'accès, la rectification ou la suppression de vos données en nous écrivant sur WhatsApp au ${WHATSAPP_DISPLAY}.`,
          ],
        },
      ]}
    />
  );
}
