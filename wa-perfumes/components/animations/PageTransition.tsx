'use client';

import { usePathname } from 'next/navigation';

/**
 * Fondu d'entrée de page en CSS pur (même rendu visuel qu'avant :
 * opacity 0 -> 1 en 0,4 s) sans embarquer framer-motion dans le
 * bundle de chaque page. La navigation est aussi plus directe
 * (pas d'attente de sortie).
 */
export default function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  return (
    <div key={pathname} className="wa-page-fade">
      {children}
    </div>
  );
}
