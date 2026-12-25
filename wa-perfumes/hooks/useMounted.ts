import { useSyncExternalStore } from 'react';

const subscribe = () => () => {};

/** false au SSR et au premier rendu client, true après hydratation.
 *  Évite les mismatches (#418) avec les stores persistés (panier/favoris). */
export function useMounted() {
  return useSyncExternalStore(subscribe, () => true, () => false);
}
