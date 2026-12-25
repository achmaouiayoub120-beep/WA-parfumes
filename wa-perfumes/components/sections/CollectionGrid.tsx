'use client';

import { useMemo, useState } from 'react';
import { Search, X } from 'lucide-react';
import type { Product } from '@/data/products/men';
import { FRAGRANCE_FAMILIES } from '@/data/products/categories';
import ProductCard from '@/components/ui/ProductCard';

type SortKey = 'selection' | 'nom' | 'prix-croissant' | 'prix-decroissant';

const SORT_OPTIONS: { value: SortKey; label: string }[] = [
  { value: 'selection', label: 'Notre sélection' },
  { value: 'nom', label: 'Nom (A → Z)' },
  { value: 'prix-croissant', label: 'Prix croissant' },
  { value: 'prix-decroissant', label: 'Prix décroissant' },
];

const familyLabel = (id: string) =>
  FRAGRANCE_FAMILIES.find((f) => f.id === id)?.nameFr ??
  id.charAt(0).toUpperCase() + id.slice(1);

const normalize = (value: string) =>
  value
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase();

/**
 * Grille complète d'une collection avec filtres client :
 * recherche (nom / inspiration), famille olfactive, tri.
 * Pas de filtre prix : les 32 parfums partagent la même grille
 * 50 / 85 / 130 DH, un filtre prix serait factice.
 */
export default function CollectionGrid({ products }: { products: Product[] }) {
  const [query, setQuery] = useState('');
  const [family, setFamily] = useState<string | null>(null);
  const [sort, setSort] = useState<SortKey>('selection');

  const families = useMemo(
    () => [...new Set(products.map((p) => p.fragranceFamily))].sort(),
    [products],
  );

  const visible = useMemo(() => {
    const q = normalize(query.trim());
    const filtered = products.filter((p) => {
      if (family && p.fragranceFamily !== family) return false;
      if (!q) return true;
      return normalize(`${p.name} ${p.inspiredBy}`).includes(q);
    });
    const sorted = [...filtered];
    switch (sort) {
      case 'nom':
        sorted.sort((a, b) => a.name.localeCompare(b.name, 'fr'));
        break;
      case 'prix-croissant':
        sorted.sort((a, b) => a.volumes[0].price - b.volumes[0].price);
        break;
      case 'prix-decroissant':
        sorted.sort((a, b) => b.volumes[0].price - a.volumes[0].price);
        break;
      default:
        sorted.sort(
          (a, b) => Number(b.isBestseller ?? false) - Number(a.isBestseller ?? false),
        );
    }
    return sorted;
  }, [products, query, family, sort]);

  const hasFilters = query.trim() !== '' || family !== null;

  return (
    <div>
      <div className="flex flex-col gap-3 sm:gap-4">
        <div className="flex flex-row items-center gap-2 sm:gap-3">
          <label className="relative min-w-0 flex-1">
            <span className="sr-only">Rechercher un parfum ou une inspiration</span>
            <Search
              size={18}
              aria-hidden="true"
              className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[var(--color-text-muted)]"
            />
            <input
              type="text"
              inputMode="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Rechercher…"
              className="min-h-[48px] w-full rounded-full border border-[rgba(168,124,52,0.35)] bg-[rgba(255,253,248,0.85)] py-3 pl-11 pr-11 text-sm text-[var(--wa-ink)] outline-none placeholder:text-[var(--color-text-muted)] focus:border-[var(--wa-gold-deep)]"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Effacer la recherche"
                className="absolute right-1 top-1/2 flex min-h-[44px] min-w-[44px] -translate-y-1/2 items-center justify-center rounded-full text-[var(--color-text-muted)]"
              >
                <X size={17} aria-hidden="true" />
              </button>
            )}
          </label>
          <label className="flex items-center gap-2 text-sm text-[var(--color-text-muted)]">
            <span className="hidden shrink-0 font-medium sm:inline">Trier</span>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as SortKey)}
              aria-label="Trier les parfums"
              className="min-h-[48px] w-[150px] rounded-full border border-[rgba(168,124,52,0.35)] bg-[rgba(255,253,248,0.85)] px-3 py-3 text-sm text-[var(--wa-ink)] outline-none focus:border-[var(--wa-gold-deep)] sm:w-auto sm:px-4"
            >
              {SORT_OPTIONS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </label>
        </div>

        <div className="-mx-1 flex flex-nowrap items-center gap-2 overflow-x-auto px-1 pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 sm:pb-0" role="group" aria-label="Filtrer par famille olfactive">
          <button
            type="button"
            onClick={() => setFamily(null)}
            aria-pressed={family === null}
            className={`min-h-[44px] shrink-0 rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
              family === null
                ? 'border-[var(--wa-ink)] bg-[var(--wa-ink)] text-[#fbf4e7]'
                : 'border-[rgba(168,124,52,0.4)] bg-[rgba(255,253,248,0.7)] text-[var(--wa-ink)] hover:border-[var(--wa-gold-deep)]'
            }`}
          >
            Toutes les familles
          </button>
          {families.map((id) => (
            <button
              key={id}
              type="button"
              onClick={() => setFamily(family === id ? null : id)}
              aria-pressed={family === id}
              className={`min-h-[44px] shrink-0 rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
                family === id
                  ? 'border-[var(--wa-ink)] bg-[var(--wa-ink)] text-[#fbf4e7]'
                  : 'border-[rgba(168,124,52,0.4)] bg-[rgba(255,253,248,0.7)] text-[var(--wa-ink)] hover:border-[var(--wa-gold-deep)]'
              }`}
            >
              {familyLabel(id)}
            </button>
          ))}
        </div>

        <p className="text-sm text-[var(--color-text-muted)]" role="status">
          {visible.length} parfum{visible.length > 1 ? 's' : ''}
          {hasFilters ? ' pour votre recherche' : ''}
          {hasFilters && (
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setFamily(null);
              }}
              className="ml-2 min-h-[44px] font-semibold text-[var(--wa-ink)] underline underline-offset-4"
            >
              Réinitialiser
            </button>
          )}
        </p>
      </div>

      {visible.length === 0 ? (
        <p className="py-16 text-center text-[var(--color-text-muted)]">
          Aucun parfum ne correspond à votre recherche. Essayez un autre nom
          d&apos;inspiration ou réinitialisez les filtres.
        </p>
      ) : (
        <div className="mt-3 grid grid-cols-2 sm:mt-6 gap-3 sm:gap-5 lg:grid-cols-3 xl:grid-cols-4">
          {visible.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
