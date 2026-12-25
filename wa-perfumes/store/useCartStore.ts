import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Product } from '@/data/products/men';
import { MEN_PRODUCTS } from '@/data/products/men';
import { WOMEN_PRODUCTS } from '@/data/products/women';
import { UNISEX_PRODUCTS } from '@/data/products/unisex';
import { MAX_QUANTITY_PER_ITEM } from '@/lib/constants';

export type CartItem = Product & {
  quantity: number;
  selectedVolume: string;
  selectedPrice: number;
};

interface CartStore {
  items: CartItem[];
  addItem: (product: Product, volume: string, price: number) => void;
  removeItem: (productId: string, volume: string) => void;
  updateQuantity: (productId: string, volume: string, quantity: number) => void;
  clearCart: () => void;
  getCartTotal: () => number;
  getCartCount: () => number;
}

const clampQuantity = (quantity: number) =>
  Math.min(MAX_QUANTITY_PER_ITEM, Math.max(1, Math.floor(quantity) || 1));

/**
 * Revalide un panier persisté contre le catalogue actuel : un article
 * inconnu ou une contenance disparue est retiré, le prix est recalculé
 * depuis le catalogue (jamais le prix figé dans le localStorage).
 */
function revalidateItems(items: unknown): CartItem[] {
  if (!Array.isArray(items)) return [];
  const catalog = [...MEN_PRODUCTS, ...WOMEN_PRODUCTS, ...UNISEX_PRODUCTS];
  const valid: CartItem[] = [];
  for (const raw of items) {
    if (!raw || typeof raw !== 'object') continue;
    const item = raw as Partial<CartItem>;
    const product = catalog.find((p) => p.id === item.id);
    if (!product || typeof item.selectedVolume !== 'string') continue;
    const volume = product.volumes.find(
      (v) => v.size.toLowerCase() === item.selectedVolume!.toLowerCase(),
    );
    if (!volume) continue;
    valid.push({
      ...product,
      quantity: clampQuantity(Number(item.quantity)),
      selectedVolume: volume.size,
      selectedPrice: volume.price,
    });
  }
  return valid;
}

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],

      addItem: (product, volume, price) => {
        // Aucun fallback silencieux : la contenance doit exister au catalogue.
        const catalogVolume = product.volumes?.find(
          (v) => v.size.toLowerCase() === volume.toLowerCase(),
        );
        if (!catalogVolume) return;
        const currentItems = get().items;
        const existingItem = currentItems.find(
          (item) => item.id === product.id && item.selectedVolume === catalogVolume.size,
        );
        if (existingItem) {
          set({
            items: currentItems.map((item) =>
              item.id === product.id && item.selectedVolume === catalogVolume.size
                ? { ...item, quantity: clampQuantity(item.quantity + 1) }
                : item,
            ),
          });
        } else {
          set({
            items: [
              ...currentItems,
              {
                ...product,
                quantity: 1,
                selectedVolume: catalogVolume.size,
                selectedPrice: catalogVolume.price ?? price,
              },
            ],
          });
        }
      },

      removeItem: (productId, volume) => {
        set({
          items: get().items.filter(
            (item) => !(item.id === productId && item.selectedVolume === volume),
          ),
        });
      },

      updateQuantity: (productId, volume, quantity) => {
        set({
          items: get().items.map((item) =>
            item.id === productId && item.selectedVolume === volume
              ? { ...item, quantity: clampQuantity(quantity) }
              : item,
          ),
        });
      },

      clearCart: () => set({ items: [] }),

      getCartTotal: () =>
        get().items.reduce(
          (total, item) => total + item.selectedPrice * item.quantity,
          0,
        ),

      getCartCount: () =>
        get().items.reduce((count, item) => count + item.quantity, 0),
    }),
    {
      name: 'wa-perfumes-cart',
      version: 2,
      migrate: (persistedState) => {
        const state = persistedState as { items?: unknown } | undefined;
        return { items: revalidateItems(state?.items) } as CartStore;
      },
      // Même version : revalider aussi à chaque réhydratation (prix à jour).
      onRehydrateStorage: () => (state) => {
        if (state) state.items = revalidateItems(state.items);
      },
    },
  ),
);
