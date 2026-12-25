'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ChevronDown, Heart, Menu, Search, ShoppingBag, X } from 'lucide-react';
import { ALL_PRODUCTS } from '@/lib/products';
import { useCartStore } from '@/store/useCartStore';
import { useFavoritesStore } from '@/store/useFavoritesStore';
import { useUIStore } from '@/store/useUIStore';
import { useAccessibleDialog } from '@/hooks/useAccessibleDialog';
import Logo from '@/components/ui/Logo';
import { useMounted } from '@/hooks/useMounted';

const LINKS = [
  { label: 'Notre Maison', href: '/#notre-maison' },
  { label: 'Finder', href: '/finder' },
  { label: 'Discovery Box', href: '/pack-decouverte' },
  { label: 'Contact', href: '/contact' },
];

const COLLECTION_LINKS = [
  { label: 'WA Signature', href: '/collections/homme' },
  { label: 'WA Élégance', href: '/collections/femme' },
  { label: 'WA Unisexe', href: '/collections/unisexe' },
];

export default function Navigation() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [favoritesOpen, setFavoritesOpen] = useState(false);
  const [query, setQuery] = useState('');

  const mounted = useMounted();
  const rawCartCount = useCartStore((s) => s.getCartCount());
  const cartCount = mounted ? rawCartCount : 0;
  const openCart = useUIStore((s) => s.openCart);
  const rawFavoriteSlugs = useFavoritesStore((s) => s.slugs);
  const favoriteSlugs = useMemo(() => (mounted ? rawFavoriteSlugs : []), [mounted, rawFavoriteSlugs]);

  const searchRef = useAccessibleDialog<HTMLDivElement>(searchOpen, () => setSearchOpen(false));
  const favoritesRef = useAccessibleDialog<HTMLDivElement>(favoritesOpen, () => setFavoritesOpen(false));

  useEffect(() => {
    let raf = 0;
    let last = false;
    raf = requestAnimationFrame(() => {
      last = window.scrollY > 24;
      setScrolled(last);
    });
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const next = window.scrollY > 24;
        if (next !== last) {
          last = next;
          setScrolled(next);
        }
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (q.length < 2) return [];
    return ALL_PRODUCTS.filter((p) =>
      [p.name, p.fragranceFamily, ...(p.mainNotes ?? []), ...p.topNotes, ...p.heartNotes, ...p.baseNotes]
        .join(' ')
        .toLowerCase()
        .includes(q),
    ).slice(0, 8);
  }, [query]);

  const favoriteProducts = useMemo(
    () => ALL_PRODUCTS.filter((p) => favoriteSlugs.includes(p.slug)),
    [favoriteSlugs],
  );
  const removeFavorite = useFavoritesStore((s) => s.remove);
  const addFavorite = useFavoritesStore((s) => s.add);
  const [lastRemoved, setLastRemoved] = useState<{ slug: string; name: string } | null>(null);
  const undoTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleRemoveFavorite = (slug: string, name: string) => {
    removeFavorite(slug);
    setLastRemoved({ slug, name });
    if (undoTimer.current) clearTimeout(undoTimer.current);
    undoTimer.current = setTimeout(() => setLastRemoved(null), 6000);
  };

  const handleUndoRemove = () => {
    if (!lastRemoved) return;
    addFavorite(lastRemoved.slug);
    setLastRemoved(null);
    if (undoTimer.current) clearTimeout(undoTimer.current);
  };

  const iconBtn =
    'relative flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full text-[var(--wa-ink)] transition-colors hover:bg-black/5';
  const badge =
    'absolute right-0.5 top-0.5 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-[var(--wa-ink)] px-1 text-[10px] font-bold text-[#fbf4e7]';
  const navLink = (active: boolean) =>
    `flex min-h-[44px] min-w-[44px] items-center justify-center text-[0.86rem] font-medium text-[var(--wa-ink)] underline-offset-8 hover:underline ${
      active ? 'underline decoration-[var(--wa-gold)] decoration-2' : ''
    }`;

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-[90] transition-all duration-500 ${
          scrolled
            ? 'border-b border-[rgba(168,124,52,0.22)] bg-[rgba(251,244,231,0.88)] shadow-[0_12px_40px_-20px_rgba(84,58,26,0.45)] backdrop-blur-xl'
            : 'bg-gradient-to-b from-[rgba(251,244,231,0.75)] to-transparent'
        }`}
      >
        <div className="wa-container flex h-[76px] items-center justify-between gap-3">
          <Logo />
          <nav aria-label="Navigation principale" className="hidden items-center gap-7 lg:flex">
            <Link href="/" aria-current={pathname === '/' ? 'page' : undefined} className={navLink(pathname === '/')}>
              Accueil
            </Link>
            <div className="group relative">
              <Link href="/#collections" className={`${navLink(false)} gap-1`}>
                Collections <ChevronDown size={15} aria-hidden="true" />
              </Link>
              <div className="invisible absolute left-1/2 top-full z-10 w-56 -translate-x-1/2 translate-y-2 rounded-2xl border border-[rgba(168,124,52,0.25)] bg-[rgba(255,253,248,0.97)] p-2 opacity-0 shadow-[0_30px_60px_-25px_rgba(84,58,26,0.5)] backdrop-blur-xl transition-all duration-300 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100">
                {COLLECTION_LINKS.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="wa-serif flex min-h-[44px] items-center rounded-xl px-4 text-[1.05rem] text-[var(--wa-ink)] hover:bg-[rgba(168,124,52,0.1)]"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>
            {LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                aria-current={pathname === link.href ? 'page' : undefined}
                className={navLink(pathname === link.href)}
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-0.5 sm:gap-1">
            <button type="button" className={iconBtn} aria-label="Rechercher un parfum" onClick={() => setSearchOpen(true)}>
              <Search size={20} strokeWidth={1.7} />
            </button>
            <button
              type="button"
              className={iconBtn}
              aria-label={`Mes favoris${favoriteSlugs.length ? ` (${favoriteSlugs.length})` : ''}`}
              onClick={() => setFavoritesOpen(true)}
            >
              <Heart size={20} strokeWidth={1.7} fill={favoriteSlugs.length ? 'currentColor' : 'none'} />
              {favoriteSlugs.length > 0 && <span className={badge}>{favoriteSlugs.length}</span>}
            </button>
            <button
              type="button"
              className={iconBtn}
              aria-label={`Ouvrir le panier${cartCount ? ` (${cartCount} article${cartCount > 1 ? 's' : ''})` : ''}`}
              onClick={openCart}
            >
              <ShoppingBag size={20} strokeWidth={1.7} />
              {cartCount > 0 && <span className={badge}>{cartCount}</span>}
            </button>
            <button
              type="button"
              className={`${iconBtn} lg:hidden`}
              aria-label={menuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((v) => !v)}
            >
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
        {menuOpen && (
          <nav aria-label="Menu mobile" className="border-t border-[rgba(168,124,52,0.22)] bg-[rgba(251,244,231,0.97)] backdrop-blur-xl lg:hidden">
            <div className="wa-container flex flex-col py-3">
              {[{ label: 'Accueil', href: '/' }, { label: 'Collections', href: '/#collections' }, ...LINKS].map((link) => (
                <Link
                  key={`${link.label}-${link.href}`}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="wa-serif flex min-h-[52px] items-center border-b border-[rgba(27,20,14,0.07)] text-[1.35rem] text-[var(--wa-ink)] last:border-0"
                >
                  {link.label}
                </Link>
              ))}
              <div className="flex flex-wrap gap-2 py-4">
                {COLLECTION_LINKS.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    className="flex min-h-[44px] items-center rounded-full border border-[rgba(168,124,52,0.4)] px-4 text-sm font-medium text-[var(--wa-ink)]"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>
          </nav>
        )}
      </header>

      {searchOpen && (
        <div className="fixed inset-0 z-[120] bg-[rgba(27,20,14,0.45)] backdrop-blur-sm" onClick={() => setSearchOpen(false)}>
          <div
            ref={searchRef}
            role="dialog"
            aria-modal="true"
            aria-label="Rechercher un parfum"
            tabIndex={-1}
            className="wa-glass mx-auto mt-24 w-[min(92vw,560px)] rounded-[1.6rem] p-5 outline-none sm:p-7"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-3">
              <h2 className="wa-serif text-2xl text-[var(--wa-ink)]">Rechercher un parfum</h2>
              <button type="button" className={iconBtn} aria-label="Fermer la recherche" onClick={() => setSearchOpen(false)}>
                <X size={20} />
              </button>
            </div>
            <label className="mt-4 block">
              <span className="sr-only">Nom, famille ou note olfactive</span>
              <input
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Ambre, rose, vanille…"
                className="min-h-[52px] w-full rounded-full border border-[rgba(168,124,52,0.4)] bg-[#fffdf8] px-5 text-base text-[var(--wa-ink)] outline-none focus:border-[var(--wa-gold-deep)]"
              />
            </label>
            {query.trim().length >= 2 && results.length === 0 && (
              <p className="mt-4 text-sm text-[var(--color-text-muted)]">
                Aucun parfum ne correspond. Essayez le{' '}
                <Link href="/finder" className="font-semibold underline" onClick={() => setSearchOpen(false)}>
                  Finder
                </Link>{' '}
                pour être guidé.
              </p>
            )}
            <ul className="mt-3 max-h-[50vh] divide-y divide-[rgba(27,20,14,0.07)] overflow-y-auto">
              {results.map((p) => (
                <li key={p.slug}>
                  <Link href={`/product/${p.slug}`} onClick={() => setSearchOpen(false)} className="flex min-h-[60px] items-center gap-4 py-2">
                    <span className="relative h-12 w-10 shrink-0 overflow-hidden rounded-lg">
                      <Image src={p.image} alt="" fill sizes="40px" className="object-cover" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="wa-serif block truncate text-lg text-[var(--wa-ink)]">{p.name}</span>
                      <span className="block text-xs capitalize text-[var(--color-text-muted)]">{p.fragranceFamily}</span>
                    </span>
                    <span className="text-sm font-semibold text-[var(--wa-ink)]">dès {p.price} DH</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}

      {favoritesOpen && (
        <div className="fixed inset-0 z-[120] bg-[rgba(27,20,14,0.45)] backdrop-blur-sm" onClick={() => setFavoritesOpen(false)}>
          <div
            ref={favoritesRef}
            role="dialog"
            aria-modal="true"
            aria-label="Mes favoris"
            tabIndex={-1}
            className="wa-glass mx-auto mt-24 w-[min(92vw,520px)] rounded-[1.6rem] p-5 outline-none sm:p-7"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-3">
              <h2 className="wa-serif text-2xl text-[var(--wa-ink)]">Mes favoris</h2>
              <button type="button" className={iconBtn} aria-label="Fermer les favoris" onClick={() => setFavoritesOpen(false)}>
                <X size={20} />
              </button>
            </div>
            {lastRemoved && (
              <div className="mt-4 flex min-h-[44px] items-center justify-between gap-3 rounded-xl bg-[rgba(27,20,14,0.06)] px-4 py-2 text-sm text-[var(--wa-ink)]" role="status">
                <span className="min-w-0 truncate">{lastRemoved.name} retiré des favoris.</span>
                <button type="button" onClick={handleUndoRemove} className="flex min-h-[44px] shrink-0 items-center px-2 font-semibold underline underline-offset-4">
                  Annuler
                </button>
              </div>
            )}
            {favoriteProducts.length === 0 ? (
              <p className="mt-4 text-sm leading-relaxed text-[var(--color-text-muted)]">
                Aucun favori pour le moment. Touchez le cœur d&apos;un parfum pour le retrouver ici.{' '}
                <Link href="/#collections" className="font-semibold underline" onClick={() => setFavoritesOpen(false)}>
                  Découvrir les collections
                </Link>
              </p>
            ) : (
              <ul className="mt-3 max-h-[50vh] divide-y divide-[rgba(27,20,14,0.07)] overflow-y-auto">
                {favoriteProducts.map((p) => (
                  <li key={p.slug} className="flex items-center gap-1">
                    <Link href={`/product/${p.slug}`} onClick={() => setFavoritesOpen(false)} className="flex min-h-[60px] min-w-0 flex-1 items-center gap-3 py-2 sm:gap-4">
                      <span className="relative h-12 w-10 shrink-0 overflow-hidden rounded-lg">
                        <Image src={p.image} alt="" fill sizes="40px" className="object-cover" />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="wa-serif block truncate text-lg text-[var(--wa-ink)]">{p.name}</span>
                        <span className="block text-sm font-semibold text-[var(--wa-ink)]">dès {p.price} DH</span>
                      </span>
                    </Link>
                    <button
                      type="button"
                      onClick={() => handleRemoveFavorite(p.slug, p.name)}
                      aria-label={`Retirer ${p.name} des favoris`}
                      className="flex min-h-[44px] shrink-0 items-center gap-1 rounded-full px-3 text-sm font-semibold text-[var(--wa-ink)] transition-colors hover:bg-black/5"
                    >
                      <X size={16} aria-hidden="true" />
                      Retirer
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      )}
    </>
  );
}
