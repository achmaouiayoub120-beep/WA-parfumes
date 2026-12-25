/**
 * Constantes globales pour WA PERFUMES.
 * Le domaine canonique est celui réellement servi en production.
 * Ne pas le remplacer par waperfumes.ma tant que ce domaine n'est pas
 * confirmé et effectivement raccordé au déploiement.
 */
export const SITE_URL = 'https://wa-parfumes.vercel.app';
export const SITE_NAME = 'WA PERFUMES';
export const WHATSAPP_NUMBER =
  process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '212785863999';
/** Coordonnées publiques fournies par WA PERFUMES (affichage + liens contact). */
export const WHATSAPP_PUBLIC_NUMBER = '212785863999';
export const WHATSAPP_DISPLAY = '+212 785 863 999';
export const WHATSAPP_CONTACT_URL = `https://wa.me/${WHATSAPP_PUBLIC_NUMBER}?text=${encodeURIComponent(
  'Bonjour WA PERFUMES, je souhaite un conseil pour choisir un parfum. Merci !',
)}`;
export const INSTAGRAM_HANDLE = '@w_a_perfume';
export const INSTAGRAM_URL = 'https://www.instagram.com/w_a_perfume';
/** Plafond par article, identique côté panier et côté API /api/order. */
export const MAX_QUANTITY_PER_ITEM = 10;
export const OG_IMAGE = '/images/og-image.jpg';
