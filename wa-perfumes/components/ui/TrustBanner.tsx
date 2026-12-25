import Link from 'next/link';
import { WHATSAPP_NUMBER } from '@/lib/constants';

/**
 * Bandeau de confiance — formulations sans chiffres non confirmés :
 * livraison partout au Maroc, paiement à la livraison, confirmation
 * WhatsApp. Délai, frais et conditions de retour seront ajoutés ici
 * quand l'exploitant les aura confirmés.
 */
const ITEMS = [
  {
    title: 'Livraison au Maroc',
    desc: 'Partout au Royaume',
    href: '/cgv',
  },
  {
    title: 'Paiement à la livraison',
    desc: 'Réglez en toute sérénité',
    href: '/cgv',
  },
  {
    title: 'Conseils WhatsApp',
    desc: 'Confirmation de commande sur WhatsApp',
    href: `https://wa.me/${WHATSAPP_NUMBER}`,
    external: true,
  },
  {
    title: 'Retours',
    desc: 'Modalités confirmées sur WhatsApp',
    href: '/cgv',
  },
];

export default function TrustBanner() {
  return (
    <section
      aria-label="Livraison, paiement et retours"
      className="w-full border-y border-[var(--color-border-subtle)] bg-[var(--color-bg-card)]"
    >
      <ul className="mx-auto grid max-w-[1440px] grid-cols-1 gap-x-6 px-4 py-2 min-[480px]:grid-cols-2 md:grid-cols-4 md:px-10 md:py-4">
        {ITEMS.map((item) => {
          const content = (
            <>
              <span className="block text-xs font-semibold uppercase tracking-wider text-[var(--color-text)]">
                {item.title}
              </span>
              <span className="block text-[11px] text-[var(--color-text-muted)]">
                {item.desc}
              </span>
            </>
          );
          const className =
            'flex min-h-[44px] flex-col items-center justify-center px-2 py-2 text-center transition-colors hover:text-[var(--color-accent)]';
          return (
            <li key={item.title}>
              {item.external ? (
                <a href={item.href} target="_blank" rel="noopener noreferrer" className={className}>
                  {content}
                </a>
              ) : (
                <Link href={item.href} className={className}>
                  {content}
                </Link>
              )}
            </li>
          );
        })}
      </ul>
    </section>
  );
}
