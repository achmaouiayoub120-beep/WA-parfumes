import type { Metadata } from 'next';
import LegalPage from '@/components/sections/LegalPage';
import { SITE_URL, WHATSAPP_DISPLAY } from '@/lib/constants';

export const metadata: Metadata = {
  title: 'Conditions générales de vente',
  description:
    'Conditions de vente WA PERFUMES : prix en dirhams, commande via WhatsApp, paiement à la livraison, livraison au Maroc, confirmation WhatsApp.',
  alternates: { canonical: `${SITE_URL}/cgv` },
};

export default function CgvPage() {
  return (
    <LegalPage
      title="Conditions générales de vente"
      intro="Les conditions applicables aux commandes passées sur WA PERFUMES."
      sections={[
        {
          title: 'Produits et prix',
          paragraphs: [
            'Les prix sont indiqués en dirhams marocains (DH) sur chaque fiche produit, selon la contenance choisie : 30 ml à 50 DH, 50 ml à 85 DH, 100 ml à 130 DH. Le Pack Découverte de 5 flacons de 30 ml est proposé à 199 DH.',
            "Nos parfums sont des créations inspirées de profils olfactifs connus, sans affiliation avec les marques citées à titre de référence. Ils ne sont pas les produits originaux de ces marques.",
          ],
        },
        {
          title: 'Commande',
          paragraphs: [
            "La commande est enregistrée via le formulaire du site, puis confirmée par l'envoi du message WhatsApp pré-rempli. Une commande n'est considérée comme confirmée qu'après cet envoi et notre retour sur WhatsApp.",
            "Si l'enregistrement en ligne échoue, le site l'indique explicitement et conserve votre panier : aucune commande n'est alors confirmée.",
          ],
        },
        {
          title: 'Paiement',
          paragraphs: ['Le paiement s’effectue à la livraison.'],
        },
        {
          title: 'Livraison',
          paragraphs: [
            'Nous livrons partout au Maroc, avec paiement à la livraison. Les modalités pratiques de livraison (délai et frais éventuels) vous sont confirmées sur WhatsApp avant l’expédition et avant tout engagement de votre part.',
          ],
        },
        {
          title: 'Retours',
          paragraphs: [
            "Pour toute demande de retour, contactez-nous sur WhatsApp : les conditions et modalités vous seront confirmées avant tout renvoi.",
            `Pour toute demande de retour, contactez-nous sur WhatsApp au ${WHATSAPP_DISPLAY} en indiquant votre numéro de commande.`,
          ],
        },
      ]}
    />
  );
}
