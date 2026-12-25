'use client';

import dynamic from 'next/dynamic';
import { useEffect, useState } from 'react';

// Drawers chargés après le premier rendu (idle) : ils ne bloquent ni le
// chargement initial ni l'hydratation. Visuellement identique — ils sont
// fermés au départ.
const CartSlider = dynamic(() => import('@/components/ui/CartSlider'), { ssr: false });
const WhatsAppDrawer = dynamic(() => import('@/components/ui/WhatsAppDrawer'), { ssr: false });

export default function DeferredDrawers() {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const w = window as Window & { requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number };
    if (w.requestIdleCallback) {
      const id = w.requestIdleCallback(() => setReady(true), { timeout: 1500 });
      return () => window.cancelIdleCallback?.(id);
    }
    const t = setTimeout(() => setReady(true), 600);
    return () => clearTimeout(t);
  }, []);
  if (!ready) return null;
  return (
    <>
      <CartSlider />
      <WhatsAppDrawer />
    </>
  );
}
