'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Sparkles } from 'lucide-react';

/**
 * Hero vidéo cinématique WA PERFUMES — plein écran champagne/soie.
 * Vidéo d'Ayoub muette autoplay loop playsinline (~1 Mo servie),
 * poster fixe en prefers-reduced-motion, parallaxe légère et pétales CSS.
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
            src="/images/hero-video-poster.jpg"
            alt="Flacon WA PERFUMES en lévitation dans une arche dorée, soie champagne et pétales"
            fill
            priority
            sizes="100vw"
            className="object-cover object-[80%_center] sm:object-[68%_center]"
          />
          <video
            className="wa-hero-video absolute inset-0 h-full w-full object-cover object-[80%_center] sm:object-[68%_center]"
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            poster="/images/hero-video-poster.jpg"
            aria-hidden="true"
          >
            <source src="/videos/hero-wa.webm" type="video/webm" />
            <source src="/videos/hero-wa.mp4" type="video/mp4" />
          </video>
        </div>
        {/* Mobile : voile localisé sous le texte du haut seulement, fondu à 46 %
            pour laisser le flacon et l'anneau orbital saturés et nets.
            Desktop (sm:) inchangé. */}
        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(249,240,223,0.92)_0%,rgba(249,240,223,0.72)_26%,rgba(249,240,223,0.22)_40%,rgba(249,240,223,0)_50%)] sm:bg-gradient-to-r sm:from-[rgba(249,240,223,0.94)] sm:via-[rgba(249,240,223,0.25)] sm:to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#f6ecdc]/85 to-transparent sm:h-40 sm:from-[#f6ecdc]" />
        <span aria-hidden="true" className="wa-petal left-[46%] top-[18%] h-5 w-3 opacity-80" />
        <span aria-hidden="true" className="wa-petal left-[58%] top-[10%] h-4 w-2.5 opacity-60" style={{ animationDelay: '-4s' }} />
        <span aria-hidden="true" className="wa-petal left-[38%] top-[62%] h-6 w-3.5 opacity-50" style={{ animationDelay: '-7s' }} />
        <span aria-hidden="true" className="wa-petal right-[6%] top-[34%] h-4 w-2.5 opacity-70" style={{ animationDelay: '-2s' }} />
      </div>

      {/* Mobile recomposé : texte en haut, flacon visible au centre, CTA en bas.
          Desktop (sm:) inchangé : bloc centré verticalement. */}
      <div className="wa-hero-shell wa-container flex min-h-[100svh] flex-col justify-start pb-10 pt-24 sm:justify-center sm:pb-24 sm:pt-36">
        <div className="wa-hero-copy flex min-h-[calc(100svh-8.5rem)] w-full max-w-[620px] flex-col sm:block sm:min-h-0">
          <p className="wa-eyebrow flex items-center gap-4">
            Maison WA
            <span aria-hidden="true" className="h-px w-14 bg-[var(--wa-gold)]" />
          </p>
          <h1 className="wa-serif mt-4 text-[2.7rem] font-medium leading-[1.02] text-[var(--wa-ink)] sm:mt-5 sm:text-[clamp(2.9rem,8.5vw,5.6rem)]">
            Le parfum
            <br />
            devient une
            <br />
            <em className="font-medium italic text-[var(--wa-gold-deep)]">signature.</em>
          </h1>
          <p className="wa-hero-sub mt-4 max-w-[440px] text-[1.02rem] leading-relaxed text-[#3a2d20] [text-shadow:0_1px_14px_rgba(249,240,223,0.85)] sm:mt-6 sm:text-[#453729] sm:[text-shadow:none]">
            Découvrez un univers de fragrances pensé pour révéler votre identité.
          </p>
          <div className="wa-hero-cta mt-auto flex flex-wrap items-center gap-3 pt-10 sm:mt-9 sm:pt-0">
            <Link href="/#collections" className="wa-btn-dark">
              Découvrir les collections <ArrowRight size={17} aria-hidden="true" />
            </Link>
            <Link href="/finder" className="wa-btn-ghost">
              <Sparkles size={16} aria-hidden="true" className="text-[var(--wa-gold-deep)]" />
              Trouver mon parfum
            </Link>
          </div>
          <p className="wa-hero-trust mt-5 text-sm font-medium text-[#453729] [text-shadow:0_1px_12px_rgba(246,236,220,0.9)] sm:mt-7 sm:text-[#57493a] sm:[text-shadow:none]">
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
