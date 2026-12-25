'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';

/**
 * Background vidéo Contact (fourni par Ayoub) : arche champagne, soie,
 * pétales, flacon WA PERFUMES anneau orbital à droite, espace à gauche.
 * Poster immédiat, vidéo démarrée en idle (version mobile allégée),
 * pause hors écran, poster fixe en prefers-reduced-motion — même
 * mécanique perf que le hero.
 */
export default function ContactBackground() {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let cancelled = false;
    const start = () => {
      if (cancelled || video.src) return;
      video.src = window.matchMedia('(max-width: 639px)').matches
        ? '/videos/contact-bg-mobile.mp4'
        : '/videos/contact-bg.mp4';
      video.play().catch(() => {});
    };
    const w = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
    };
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
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 top-0 h-[min(115svh,980px)] overflow-hidden"
    >
      <Image
        src="/images/contact-bg-poster.jpg"
        alt=""
        fill
        sizes="100vw"
        className="object-cover object-[68%_center] lg:object-center"
      />
      <video
        ref={videoRef}
        className="absolute inset-0 h-full w-full object-cover object-[68%_center] lg:object-center"
        muted
        loop
        playsInline
        preload="none"
      />
      {/* Lisibilité titre/cartes à gauche, flacon visible à droite */}
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(251,244,231,0.90)_0%,rgba(251,244,231,0.66)_48%,rgba(251,244,231,0.20)_100%)]" />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#f6ecdc] to-transparent" />
    </div>
  );
}
