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
  const videoRef = useRef<HTMLVideoElement>(null);

  // Parallaxe légère (desktop pointeur fin uniquement : sur tactile elle
  // coûtait des repaints plein écran pendant le scroll).
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (!window.matchMedia('(pointer: fine)').matches) return;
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

  // Vidéo chargée après le premier rendu (idle) : le poster identique
  // s'affiche immédiatement, la vidéo prend le relais sans bloquer le
  // chargement initial. Version mobile allégée sur petit écran.
  // Pause hors écran pour garder le scroll fluide.
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let cancelled = false;
    const start = () => {
      if (cancelled || video.src) return;
      video.src = window.matchMedia('(max-width: 639px)').matches
        ? '/videos/hero-model-v2-mobile.mp4'
        : '/videos/hero-model-v2.mp4';
      video.play().catch(() => {});
    };
    const w = window as Window & { requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number };
    let idleId = 0;
    let timer: ReturnType<typeof setTimeout> | undefined;
    if (w.requestIdleCallback) idleId = w.requestIdleCallback(start, { timeout: 1800 });
    else timer = setTimeout(start, 700);
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!video.src) return;
        if (entry.isIntersecting) video.play().catch(() => {});
        else video.pause();
      },
      { threshold: 0.05 },
    );
    io.observe(video);
    return () => {
      cancelled = true;
      if (idleId) window.cancelIdleCallback?.(idleId);
      if (timer) clearTimeout(timer);
      io.disconnect();
    };
  }, []);

  return (
    <section aria-label="WA PERFUMES — Le parfum devient une signature" className="relative isolate overflow-hidden">
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div ref={imgWrapRef} className="absolute inset-0 will-change-transform" style={{ transform: 'scale(1.06)' }}>
          <Image
            src="/images/hero-model-poster-v2.jpg"
            alt="Modèle WA PERFUMES vaporisant le parfum, anneau doré et soie champagne"
            fill
            priority
            sizes="100vw"
            className="wa-hero-media object-cover sm:object-[58%_center]"
          />
          <video
            ref={videoRef}
            className="wa-hero-video wa-hero-media absolute inset-0 h-full w-full object-cover sm:object-[58%_center]"
            muted
            loop
            playsInline
            preload="none"
            aria-hidden="true"
          />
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
            WA PERFUMES
            <span aria-hidden="true" className="h-px w-14 bg-[var(--wa-gold)]" />
          </p>
          <h1 className="wa-serif mt-4 text-[2.35rem] font-medium leading-[1.02] text-[var(--wa-ink)] sm:mt-5 sm:text-[clamp(2.9rem,8.5vw,5.6rem)]">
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
          <p className="wa-hero-trust mt-4 w-fit rounded-full bg-[rgba(249,240,223,0.88)] px-3.5 py-2 text-[0.82rem] font-semibold leading-snug text-[#332619] shadow-[0_10px_30px_-14px_rgba(84,58,26,0.55)] backdrop-blur sm:mt-7 sm:bg-transparent sm:px-0 sm:py-0 sm:text-sm sm:font-medium sm:text-[#57493a] sm:shadow-none sm:backdrop-blur-none">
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
