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
  // Image corrigée (Le Male Elixir) : nom versionné anti-cache.
  if (slug === 'elixir-lavande') return '/images/products/elixir-lavande-v5.webp';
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
