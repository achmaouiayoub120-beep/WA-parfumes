import Link from 'next/link';
import { WHATSAPP_NUMBER } from '@/lib/constants';

/**
 * Bandeau de confiance — uniquement des engagements déjà présents sur le
 * site (fiche produit / accordéons) : livraison partout au Maroc,
 * paiement à la livraison, conseils WhatsApp, retours sous 14 jours
 * pour un produit non ouvert et scellé. Aucun délai ni gratuité de
 * livraison n'est promis ici : les textes existants se contredisent
 * (24/48h vs 2 à 4 jours ouvrés, offerte ou non) — à trancher par
 * l'exploitant avant d'afficher une promesse chiffrée.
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
    desc: 'Assistance dédiée 7j/7',
    href: `https://wa.me/${WHATSAPP_NUMBER}`,
    external: true,
  },
  {
    title: 'Retours sous 14 jours',
    desc: 'Produit non ouvert et scellé',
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
