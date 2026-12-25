import { create } from 'zustand';
import { persist } from 'zustand/middleware';

/** Favoris locaux (slugs produits), persistés dans le navigateur. */
interface FavoritesStore {
  slugs: string[];
  toggle: (slug: string) => void;
  remove: (slug: string) => void;
  add: (slug: string) => void;
  isFavorite: (slug: string) => boolean;
}

export const useFavoritesStore = create<FavoritesStore>()(
  persist(
    (set, get) => ({
      slugs: [],
      toggle: (slug) =>
        set((state) => ({
          slugs: state.slugs.includes(slug)
            ? state.slugs.filter((s) => s !== slug)
            : [...state.slugs, slug],
        })),
      remove: (slug) => set((state) => ({ slugs: state.slugs.filter((s) => s !== slug) })),
      add: (slug) =>
        set((state) => (state.slugs.includes(slug) ? state : { slugs: [...state.slugs, slug] })),
      isFavorite: (slug) => get().slugs.includes(slug),
    }),
    { name: 'wa-perfumes-favorites', version: 1 },
  ),
);
