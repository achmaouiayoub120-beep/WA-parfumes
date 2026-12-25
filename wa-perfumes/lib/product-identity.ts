/**
 * Identité publique d'un produit : slug canonique et visuel propres à WA PERFUMES.
 * Slug = nom du produit en kebab-case, sans le préfixe « WA »
 * (ex. « WA Ambre Royal » -> « ambre-royal »).
 * Le coordinateur fournit les visuels dans public/images/products/<slug>.webp.
 */
export function slugifyProductName(name: string): string {
  return name
    .replace(/^(?:WA|WA)\s+/i, '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export function productImagePath(name: string): string {
  const slug = slugifyProductName(name);
  // Images régénérées depuis vraies photos de référence (v9, 25 produits) : anti-cache.
  const fidelityV9 = new Set(['ambre-nuit','ambre-royal','azur-mediterranee','baies-velours','bleu-nuit','bois-raffine','caramel-absolu','cedrat-boise','chypre-ambre','ecarlate-absolu','elixir-lavande','epice-noire','iris-noir','jardin-tropique','miel-cuir','neroli-blanc','nuit-cedre','or-liquide','orange-royale','riviera-soleil','rose-oud','santal-sacre','vanille-santal']);
  if (fidelityV9.has(slug)) return `/images/products/${slug}-v9.webp`;
  // Image corrigée (vraie bouteille Kayali Yum Boujee Marshmallow) : nom versionné anti-cache.
  if (slug === 'marshmallow-velours') return '/images/products/marshmallow-velours-v2.webp';
  // Images régénérées depuis vraies photos de référence (v8) : noms versionnés anti-cache.
  const fidelityV8 = new Set([
    'victoire', 'lys-ambre', 'cristal-ambre', 'vanille-doree',
    'vetiver-eternel', 'musc-neroli', 'tabac-vanille',
  ]);
  if (fidelityV8.has(slug)) return `/images/products/${slug}-v8.webp`;
  // Images régénérées fidélité bouteille originale (audit v7) : noms versionnés anti-cache.
  const fidelityV7 = new Set([
    'jardin-tropique', 'nuit-cedre', 'caramel-absolu', 'miel-cuir',
    'or-liquide', 'bois-raffine', 'baies-velours', 'ecarlate-absolu',
    'santal-sacre', 'rose-oud', 'neroli-blanc',
    'ambre-nuit', 'musc-absolu',
    'cedrat-boise', 'vanille-santal',
  ]);
  if (fidelityV7.has(slug)) return `/images/products/${slug}-v7.webp`;
  return `/images/products/${slug}.webp`;
}

export function productImageAlt(name: string, collection: string): string {
  const label =
    collection === 'homme'
      ? 'collection homme'
      : collection === 'femme'
        ? 'collection femme'
        : 'collection unisexe';
  return `Flacon ${name}, parfum WA PERFUMES ${label}`;
}
