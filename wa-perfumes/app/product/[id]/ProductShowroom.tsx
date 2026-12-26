'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { gsap } from 'gsap';
import { useCartStore } from '@/store/useCartStore';
import { useUIStore } from '@/store/useUIStore';
import EditorialOlfactory from '@/components/ui/EditorialOlfactory';
import { ProductMetrics } from '@/components/ui/IntensityGauge';
import { ProductAccordions } from '@/components/ui/ProductAccordion';
import LayeringSection from '@/components/ui/LayeringSection';
import SmartOrderForm from '@/components/ui/SmartOrderForm';
import type { Product } from '@/data/products/men';
import { FRAGRANCE_FAMILIES, SEASONS, OCCASIONS, MOODS } from '@/data/products/categories';
import Footer from '@/components/sections/Footer';

const familyFr = (id: string) =>
  FRAGRANCE_FAMILIES.find((f) => f.id === id)?.nameFr ?? id;
const seasonFr = (id: string) => SEASONS.find((s) => s.id === id)?.nameFr ?? id;
const occasionFr = (id: string) =>
  OCCASIONS.find((o) => o.id === id)?.nameFr ?? id;
const moodFr = (id: string) => MOODS.find((m) => m.id === id)?.nameFr ?? id;

export default function ProductShowroom({ product }: { product: Product }) {
  const sectionRef = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const infoRef = useRef<HTMLDivElement>(null);
  const addItem = useCartStore((s) => s.addItem);
  const openCart = useUIStore((s) => s.openCart);

  const accent = product.collection === 'homme' ? 'var(--color-silver)' 
    : product.collection === 'unisexe' ? 'var(--color-violet)' 
    : 'var(--color-accent-rose)';
  const accentMuted = product.collection === 'homme' ? 'var(--color-accent-bg-hover)' 
    : product.collection === 'unisexe' ? 'var(--color-accent-violet-muted)' 
    : 'var(--color-accent-rose-muted)';

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Image reveal
      gsap.fromTo(
        imageRef.current,
        { opacity: 0, scale: 1.03 },
        { opacity: 1, scale: 1, duration: 1.2, ease: 'power3.out', delay: 0.2 }
      );

      // Content reveal stagger
      if (infoRef.current) {
        const els = infoRef.current.querySelectorAll('.reveal-item');
        gsap.fromTo(
          els,
          { opacity: 0, y: 25 },
          { opacity: 1, y: 0, duration: 0.7, stagger: 0.06, ease: 'power3.out', delay: 0.5 }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const [selectedVolumeIdx, setSelectedVolumeIdx] = useState(0);
  const [isOrderFormOpen, setIsOrderFormOpen] = useState(false);
  const currentVolume = product.volumes ? product.volumes[selectedVolumeIdx] : { size: product.volume, price: product.price };

  const handleAddToCart = () => {
    // Si volumes existe on l'utilise, sinon fallback sur volume/price originaux (sécurité)
    addItem(product, currentVolume.size, currentVolume.price);
    openCart();
  };

  return (
    <section ref={sectionRef} className="min-h-screen">
      {/* Subtle ambient glow */}
      <div
        className="fixed inset-0 pointer-events-none z-0"
        style={{
          background: `radial-gradient(ellipse 50% 35% at 25% 50%, ${accentMuted}, transparent)`,
        }}
      />

      <div className="relative z-10 max-w-[1440px] mx-auto px-6 md:px-10 pt-28 pb-16">
        {/* Breadcrumb */}
        <nav aria-label="Fil d’Ariane" className="mb-5 flex flex-wrap items-center gap-x-2 gap-y-1 text-[0.72rem] uppercase tracking-[0.2em]">
          <Link href="/" className="flex min-h-[44px] items-center text-[var(--color-text-subtle)] hover:text-[var(--color-accent)] transition-colors">
            Accueil
          </Link>
          <span className="text-[var(--color-text-subtle)] opacity-40">/</span>
          <Link
            href={`/collections/${product.collection}`}
            className="flex min-h-[44px] items-center text-[var(--color-text-subtle)] hover:text-[var(--color-accent)] transition-colors"
          >
            {product.collection === 'homme' ? 'WA Signature' : product.collection === 'unisexe' ? 'WA Unisexe' : 'WA Élégance'}
          </Link>
          <span className="text-[var(--color-text-subtle)] opacity-40">/</span>
          <span className="flex min-h-[44px] items-center text-[var(--color-text-muted)]">{product.name}</span>
        </nav>

        {/* ─── SPLIT-SCREEN LAYOUT ─── */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 lg:gap-16">

          {/* ────────────── LEFT — STICKY IMAGE ────────────── */}
          <div ref={imageRef} className="relative opacity-0 lg:sticky lg:top-28 lg:self-start">
            <div className="relative aspect-[3/4] bg-[var(--color-bg-elevated)] overflow-hidden">
              <Image
                src={product.image}
                alt={product.imageAlt || `Flacon ${product.name}, parfum WA PERFUMES`}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
                priority
                quality={90}
              />
              {/* Bottom gradient fade */}
              <div className="absolute bottom-0 left-0 right-0 h-1/3 bg-gradient-to-t from-[var(--color-bg)]/50 to-transparent" />
            </div>

            {/* Collection badge */}
            <div className="absolute top-5 left-5">
              <span
                className="px-3 py-1.5 text-[0.7rem] uppercase tracking-[0.22em] backdrop-blur-md"
                style={{
                  color: '#fbf4e7',
                  background: 'rgba(23, 15, 9, 0.55)',
                  border: '1px solid rgba(251, 244, 231, 0.35)',
                }}
              >
                {product.collection === 'homme' ? 'WA Signature' : product.collection === 'unisexe' ? 'WA Unisexe' : 'WA Élégance'}
              </span>
            </div>
          </div>

          {/* ────────────── RIGHT — SCROLLABLE CONTENT ────────────── */}
          <div ref={infoRef} className="flex min-w-0 flex-col gap-10 pb-28 pt-8 lg:pb-20 lg:pt-2">

            <div className="flex flex-col gap-4">
              {/* ── Number ── */}
              <p className="reveal-item text-[0.72rem] uppercase tracking-[0.3em]" style={{ color: accent }}>
                Parfum N°{product.number}
              </p>

              {/* ── Name ── */}
              <h1 className="reveal-item font-[family-name:var(--font-cormorant)] text-4xl md:text-5xl lg:text-[3.5rem] font-light tracking-[0.03em] text-[var(--color-text)] leading-tight">
                {product.name}
              </h1>

              {/* ── Inspiration ── */}
              <p className="reveal-item text-sm text-[var(--color-text-subtle)] italic">
                Profil olfactif inspiré de {product.inspiredBy}
              </p>
              <p className="reveal-item max-w-lg border border-[var(--color-border-faint)] bg-[var(--color-bg-card)] px-4 py-3 text-[13px] leading-relaxed text-[var(--color-text-muted)]">
                Création WA PERFUMES inspirée de ce profil olfactif, sans
                affiliation avec la marque citée. Il ne s&apos;agit pas du
                produit original de cette marque.
              </p>
              
              {/* ── Description ── */}
              <p className="reveal-item text-[0.85rem] leading-relaxed text-[var(--color-text-muted)] max-w-lg mt-2">
                {product.pyramid?.description || product.description}
              </p>

              {/* ── Price & Volume Selector ── */}
              <div className="reveal-item mt-6 space-y-4">
                <p className="text-[0.72rem] uppercase tracking-[0.25em] text-[var(--color-text-subtle)]">
                  Sélectionnez la contenance
                </p>
                <div className="flex flex-wrap gap-3">
                  {(product.volumes || [{ size: product.volume, price: product.price }]).map((vol, idx) => {
                    const isSelected = selectedVolumeIdx === idx;
                    return (
                      <button
                        key={vol.size}
                        onClick={() => setSelectedVolumeIdx(idx)}
                        className={`flex min-h-[44px] items-center gap-3 px-5 py-3 border transition-all duration-300 ${
                          isSelected 
                            ? 'border-[var(--color-accent)] bg-[var(--color-accent-bg-subtle)]' 
                            : 'border-[var(--color-border)] hover:border-[var(--color-accent-border-hover)]'
                        }`}
                      >
                        <span className={`text-[0.78rem] font-semibold uppercase tracking-[0.14em] ${isSelected ? 'text-[var(--color-accent)]' : 'text-[var(--color-text)]'}`}>
                          {vol.size}
                        </span>
                        <span className="text-[var(--color-text-subtle)] opacity-40">|</span>
                        <span className={`font-[family-name:var(--font-cormorant)] text-lg ${isSelected ? 'text-[var(--color-accent)]' : 'text-[var(--color-text-muted)]'}`}>
                          {vol.price} DH
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* ── Add to Cart Button ── */}
            <div className="reveal-item mt-2 flex flex-col sm:flex-row gap-3">
              <button
                onClick={handleAddToCart}
                className="min-h-[52px] flex-1 border border-[#333] bg-[#1A1A1A] px-8 py-5 text-[0.78rem] font-medium uppercase tracking-widest text-white transition-all duration-500 hover:bg-[#0A0A0A]"
              >
                Ajouter au Panier — {currentVolume.price} DH
              </button>
              <button
                onClick={() => setIsOrderFormOpen(true)}
                className="min-h-[52px] flex-1 bg-[var(--color-gold)] px-8 py-5 text-[0.78rem] font-bold uppercase tracking-widest text-black transition-all duration-500 hover:opacity-90"
              >
                Commander via WhatsApp
              </button>
            </div>

            {/* ── Divider ── */}
            <div className="reveal-item w-full h-px mt-4" style={{ backgroundColor: `color-mix(in srgb, ${accent} 20%, transparent)` }} />

            {/* ── OLFACTORY TIMELINE ── */}
            <div className="reveal-item">
              <h3 className="mb-4 text-[0.72rem] uppercase tracking-[0.3em] text-[var(--color-text-subtle)]">
                Architecture du Parfum
              </h3>
              <EditorialOlfactory
                pyramid={product.pyramid}
                mainNotes={product.mainNotes}
                topNotes={product.topNotes || []}
                heartNotes={product.heartNotes || []}
                baseNotes={product.baseNotes || []}
                accentColor={accent}
              />
            </div>

            {/* ── INTENSITY GAUGES ── */}
            <div className="reveal-item">
              <h3 className="mb-6 text-[0.72rem] uppercase tracking-[0.3em] text-[var(--color-text-subtle)]">
                Caractère
              </h3>
              <ProductMetrics
                product={product}
                accentColor={accent}
                className="space-y-4 w-full max-w-sm"
              />
            </div>

            {/* ── Product Details Grid ── */}
            <div className="reveal-item grid grid-cols-2 gap-x-8 gap-y-5 max-w-sm">
              <div>
                <span className="mb-1 block text-[0.7rem] uppercase tracking-[0.22em] text-[var(--color-text-subtle)]">Famille</span>
                <span className="text-sm text-[var(--color-text)] capitalize">{product.pyramid?.family || familyFr(product.fragranceFamily)}</span>
              </div>
              <div>
                <span className="mb-1 block text-[0.7rem] uppercase tracking-[0.22em] text-[var(--color-text-subtle)]">Ambiance</span>
                <span className="text-sm text-[var(--color-text)] capitalize">{product.pyramid?.style || moodFr(product.mood)}</span>
              </div>
              <div>
                <span className="mb-1 block text-[0.7rem] uppercase tracking-[0.22em] text-[var(--color-text-subtle)]">Saisons</span>
                <span className="text-sm text-[var(--color-text)] capitalize">{product.seasons?.map(seasonFr).join(', ')}</span>
              </div>
              <div>
                <span className="mb-1 block text-[0.7rem] uppercase tracking-[0.22em] text-[var(--color-text-subtle)]">Occasions</span>
                <span className="text-sm text-[var(--color-text)] capitalize">{product.occasions?.slice(0, 2).map(occasionFr).join(', ')}</span>
              </div>
            </div>

            {/* ── Divider ── */}
            <div className="reveal-item w-full h-px" style={{ backgroundColor: `color-mix(in srgb, ${accent} 15%, transparent)` }} />

            {/* ── ACCORDIONS ── */}
            <div className="reveal-item">
              <ProductAccordions />
            </div>

            {/* ── LAYERING SECTION ── */}
            <div className="reveal-item">
              <LayeringSection currentProduct={product} />
            </div>

          </div>
        </div>
      </div>
      {/* CTA sticky mobile : prix + ajout toujours accessibles au pouce */}
      <div
        className="fixed inset-x-0 bottom-0 z-40 border-t border-[rgba(168,124,52,0.3)] bg-[rgba(251,244,231,0.94)] backdrop-blur-xl lg:hidden"
        style={{ paddingBottom: 'env(safe-area-inset-bottom, 0px)' }}
      >
        <div className="flex items-center gap-3 px-4 py-3">
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-semibold text-[var(--wa-ink)]">{product.name}</p>
            <p className="text-[0.78rem] text-[var(--color-text-muted)]">
              {currentVolume.size} · {currentVolume.price} DH
            </p>
          </div>
          <button
            type="button"
            onClick={handleAddToCart}
            className="min-h-[52px] shrink-0 rounded-full bg-[var(--wa-ink)] px-6 text-sm font-semibold text-[#fbf4e7] shadow-[0_14px_28px_-12px_rgba(23,19,16,0.6)] transition-transform active:scale-95"
          >
            Ajouter au panier
          </button>
        </div>
      </div>
          <SmartOrderForm
        isOpen={isOrderFormOpen}
        onClose={() => setIsOrderFormOpen(false)}
        product={{ id: product.id, name: product.name, price: currentVolume.price, volume: currentVolume.size, currency: product.currency }}
      />
      <Footer />
    </section>
  );
}


