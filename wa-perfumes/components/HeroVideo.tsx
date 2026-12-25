'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Sparkles } from 'lucide-react';

/**
 * Hero maquette WA PERFUMES — plein écran champagne/soie.
 * Image statique optimisée (pas de vidéo autoplay lourde) ;
 * parallaxe légère et pétales CSS, désactivés en reduced-motion.
 */
export default function HeroVideo() {
  const imgWrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const el = imgWrapRef.current;
        if (el && window.scrollY < window.innerHeight) {
          el.style.transform = `translateY(${window.scrollY * 0.12}px) scale(1.06)`;
        }
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section aria-label="WA PERFUMES — Le parfum devient une signature" className="relative isolate overflow-hidden">
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div ref={imgWrapRef} className="absolute inset-0 will-change-transform" style={{ transform: 'scale(1.06)' }}>
          <Image
            src="/images/hero.jpg"
            alt="Flacons WA PERFUMES sur pierre claire, arche dorée et pétales, lumière champagne"
            fill
            priority
            sizes="100vw"
            className="hidden object-cover object-[68%_center] sm:block"
          />
          <Image
            src="/images/hero-mobile.jpg"
            alt="Flacons WA PERFUMES sur pierre claire, arche dorée et pétales, lumière champagne"
            fill
            priority
            sizes="100vw"
            className="object-cover object-[74%_center] sm:hidden"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-[rgba(249,240,223,0.97)] via-[rgba(249,240,223,0.90)] to-[rgba(249,240,223,0.45)] sm:bg-gradient-to-r sm:from-[rgba(249,240,223,0.94)] sm:via-[rgba(249,240,223,0.25)] sm:to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#f6ecdc] to-transparent" />
        <span aria-hidden="true" className="wa-petal left-[46%] top-[18%] h-5 w-3 opacity-80" />
        <span aria-hidden="true" className="wa-petal left-[58%] top-[10%] h-4 w-2.5 opacity-60" style={{ animationDelay: '-4s' }} />
        <span aria-hidden="true" className="wa-petal left-[38%] top-[62%] h-6 w-3.5 opacity-50" style={{ animationDelay: '-7s' }} />
        <span aria-hidden="true" className="wa-petal right-[6%] top-[34%] h-4 w-2.5 opacity-70" style={{ animationDelay: '-2s' }} />
      </div>

      <div className="wa-container flex min-h-[100svh] flex-col justify-center pb-24 pt-32 sm:pt-36">
        <div className="max-w-[620px]">
          <p className="wa-eyebrow flex items-center gap-4">
            Maison WA
            <span aria-hidden="true" className="h-px w-14 bg-[var(--wa-gold)]" />
          </p>
          <h1 className="wa-serif mt-5 text-[clamp(2.9rem,8.5vw,5.6rem)] font-medium leading-[1.02] text-[var(--wa-ink)]">
            Le parfum
            <br />
            devient une
            <br />
            <em className="font-medium italic text-[var(--wa-gold-deep)]">signature.</em>
          </h1>
          <p className="mt-6 max-w-[440px] text-[1.02rem] leading-relaxed text-[#453729]">
            Découvrez un univers de fragrances pensé pour révéler votre identité.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-3">
            <Link href="/#collections" className="wa-btn-dark">
              Découvrir les collections <ArrowRight size={17} aria-hidden="true" />
            </Link>
            <Link href="/finder" className="wa-btn-ghost">
              <Sparkles size={16} aria-hidden="true" className="text-[var(--wa-gold-deep)]" />
              Trouver mon parfum
            </Link>
          </div>
          <p className="mt-7 text-sm font-medium text-[#57493a]">
            Parfums inspirés dès <strong className="text-[var(--wa-ink)]">50 DH</strong> · Paiement à la livraison ·
            Livraison partout au Maroc
          </p>
        </div>
      </div>

      <a
        href="#collections"
        aria-label="Faire défiler vers les collections"
        className="absolute bottom-7 left-[clamp(1.25rem,4vw,3.5rem)] hidden min-h-[44px] flex-col items-center gap-2 text-[0.62rem] font-semibold uppercase tracking-[0.34em] text-[#57493a] sm:flex"
      >
        <span className="flex h-10 w-6 items-start justify-center rounded-full border border-[rgba(87,73,58,0.45)] pt-1.5">
          <span aria-hidden="true" className="wa-scroll-dot h-2 w-1 rounded-full bg-[var(--wa-gold-deep)]" />
        </span>
        Scroll
      </a>
    </section>
  );
}
