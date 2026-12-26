import Link from 'next/link';
import { ArrowUp, MessageCircle } from 'lucide-react';
import InstagramIcon from '@/components/ui/InstagramIcon';
import {
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
  WHATSAPP_CONTACT_URL,
  WHATSAPP_DISPLAY,
} from '@/lib/constants';
import Logo from '@/components/ui/Logo';

const COLUMNS: { title: string; links: { label: string; href: string }[] }[] = [
  {
    title: 'Collections',
    links: [
      { label: 'Signature', href: '/collections/homme' },
      { label: 'Élégance', href: '/collections/femme' },
      { label: 'Unisexe', href: '/collections/unisexe' },
      { label: 'Discovery Box', href: '/pack-decouverte' },
    ],
  },
  {
    title: 'Service Client',
    links: [
      { label: 'FAQ', href: '/#faq' },
      { label: 'Livraison & retours', href: '/cgv' },
      { label: 'Finder — trouver mon parfum', href: '/finder' },
    ],
  },
  {
    title: 'À Propos',
    links: [
      { label: 'Notre Maison', href: '/#notre-maison' },
      { label: 'Contact', href: '/contact' },
      { label: 'Mentions Légales', href: '/mentions-legales' },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[#14100c] text-[#f3e6cf]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(201,164,92,0.28),transparent_65%)]"
      />
      <div className="wa-container relative grid gap-8 py-10 lg:py-16 lg:grid-cols-[1.3fr_2fr_1.3fr] lg:gap-16">
        <div>
          <Logo variant="light" />
          <p className="wa-serif mt-6 max-w-[260px] text-[1.25rem] italic leading-snug text-[#e8d7b8]">
            Plus qu&apos;un parfum, une expérience.
          </p>
          <p className="mt-5 max-w-[320px] text-[0.8rem] leading-relaxed text-[#c9b896]">
            Fragrances inspirées de profils olfactifs connus, sans affiliation avec les marques citées à
            titre de référence.
          </p>
        </div>

        <nav aria-label="Liens de pied de page" className="grid grid-cols-2 gap-10 sm:grid-cols-3">
          {COLUMNS.map((column) => (
            <div key={column.title}>
              <h3 className="text-[0.78rem] font-semibold uppercase tracking-[0.22em] text-[#e6c98c]">
                {column.title}
              </h3>
              <ul className="mt-4 space-y-1">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="flex min-h-[44px] items-center text-sm text-[#f3e6cf] underline-offset-4 hover:text-white hover:underline"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>

        <div>
          <h3 className="wa-serif text-[1.5rem] text-[#fbf4e7]">Restez inspiré</h3>
          <p className="mt-2 text-sm leading-relaxed text-[#c9b896]">
            Une question sur un parfum, une commande ou une livraison ? Écrivez-nous sur WhatsApp, nous
            vous répondons directement.
          </p>
          <a
            href={WHATSAPP_CONTACT_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex min-h-[52px] items-center gap-2.5 rounded-full bg-[#fbf4e7] px-6 text-sm font-semibold text-[#14100c] transition-transform duration-300 hover:-translate-y-0.5"
          >
            <MessageCircle size={18} aria-hidden="true" />
            Nous écrire sur WhatsApp
          </a>
          <p className="mt-4 text-sm text-[#c9b896]">
            WhatsApp {WHATSAPP_DISPLAY} · Instagram {INSTAGRAM_HANDLE}
          </p>
          <div className="mt-5 flex items-center gap-3">
            <a
              href={WHATSAPP_CONTACT_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`WA PERFUMES sur WhatsApp, ${WHATSAPP_DISPLAY}`}
              className="flex min-h-[48px] min-w-[48px] items-center justify-center rounded-full border border-[rgba(230,201,140,0.45)] text-[#e6c98c] transition-transform duration-300 hover:-translate-y-0.5"
            >
              <MessageCircle size={20} aria-hidden="true" />
            </a>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`WA PERFUMES sur Instagram, ${INSTAGRAM_HANDLE}`}
              className="flex min-h-[48px] min-w-[48px] items-center justify-center rounded-full border border-[rgba(230,201,140,0.45)] text-[#e6c98c] transition-transform duration-300 hover:-translate-y-0.5"
            >
              <InstagramIcon size={20} />
            </a>
          </div>
          <p className="mt-4 text-sm text-[#c9b896]">Paiement à la livraison · Livraison partout au Maroc</p>
        </div>
      </div>

      <div className="relative border-t border-[rgba(230,201,140,0.18)]">
        <div className="wa-container flex flex-wrap items-center justify-between gap-x-6 gap-y-2 py-4 text-[0.78rem] text-[#c9b896]">
          <p>© {new Date().getFullYear()} WA PERFUMES. Tous droits réservés.</p>
          <div className="flex flex-wrap items-center gap-x-5">
            <Link href="/confidentialite" className="flex min-h-[44px] items-center underline-offset-4 hover:underline">
              Confidentialité
            </Link>
            <Link href="/cgv" className="flex min-h-[44px] items-center underline-offset-4 hover:underline">
              Conditions Générales
            </Link>
            <Link href="/mentions-legales" className="flex min-h-[44px] items-center underline-offset-4 hover:underline">
              Mentions Légales
            </Link>
            <a
              href="#collections"
              aria-label="Retour en haut de page"
              className="flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full border border-[rgba(230,201,140,0.4)] text-[#e6c98c] transition-transform hover:-translate-y-0.5"
            >
              <ArrowUp size={17} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
