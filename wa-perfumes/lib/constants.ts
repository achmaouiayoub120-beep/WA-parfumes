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
/** Plafond par article, identique côté panier et côté API /api/order. */
export const MAX_QUANTITY_PER_ITEM = 10;
export const OG_IMAGE = '/images/og-image.jpg';
