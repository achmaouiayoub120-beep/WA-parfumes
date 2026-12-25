'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

/**
 * Séquence cinematic-scroll WA PERFUMES (skill motionsites_cinematic_scroll,
 * mécanique « plongée dans la texture + couches étiquetées », ré-implémentée
 * à l'originale pour la maison — aucun design/média tiers).
 *
 * Storyboard (le scroll est le bouton lecture, retour arrière = film inversé) :
 *  1. Plongée dans le liquide doré — le visuel maison zoome lentement.
 *  2. Les notes se séparent en couches autour du flacon WA
 *     (tête / cœur / fond), étiquettes HTML réelles.
 *  3. Le flacon se recentre, sortie naturelle vers les trois collections.
 *
 * Performance : aucune vidéo, aucun scrub currentTime ; un seul temps
 * --p (0→1) pilote transforms/opacity GPU via rAF. Images existantes,
 * lazy. Sans JS ou en prefers-reduced-motion : version statique complète,
 * tout le texte visible, rien piégé derrière l'animation.
 */
const NOTES = [
  { layer: 'Notes de tête', detail: 'Bergamote · Lavande · Cédrat', side: 'left', top: '16%' },
  { layer: 'Notes de cœur', detail: 'Iris · Cannelle · Fleur d’oranger', side: 'right', top: '42%' },
  { layer: 'Notes de fond', detail: 'Ambre · Vanille · Santal', side: 'left', top: '68%' },
] as const;

export default function CinematicScroll() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    section.classList.add('is-live');
    let raf = 0;
    const update = () => {
      raf = 0;
      const rect = section.getBoundingClientRect();
      const total = rect.height - window.innerHeight;
      const progress = total > 0 ? Math.min(1, Math.max(0, -rect.top / total)) : 0;
      section.style.setProperty('--p', progress.toFixed(4));
      // Scènes hors champ : inertes (pas de focus clavier invisible).
      const scene = progress < 0.26 ? 0 : progress < 0.76 ? 1 : 2;
      section.querySelectorAll<HTMLElement>('.wa-cine-copy').forEach((copy, i) => {
        copy.toggleAttribute('inert', i !== scene);
      });
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (raf) cancelAnimationFrame(raf);
      section.classList.remove('is-live');
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="wa-cine"
      aria-label="WA PERFUMES — plongée dans le liquide doré, les notes en couches"
    >
      <div className="wa-cine-stage">
        {/* Couche 1 — liquide doré (visuel maison existant, zoom au scroll) */}
        <div className="wa-cine-liquid" aria-hidden="true">
          <Image
            src="/images/maison-wa-v4.jpg"
            alt=""
            fill
            sizes="100vw"
            loading="lazy"
            className="object-cover object-[82%_center]"
          />
          <div className="wa-cine-veil" />
        </div>

        <div className="wa-cine-inner wa-container">
          {/* Scène 1 — la plongée */}
          <div className="wa-cine-copy wa-cine-copy--dive">
            <p className="wa-eyebrow">La matière WA</p>
            <h2 className="wa-serif wa-cine-title">
              Plongez dans le <em>liquide doré.</em>
            </h2>
            <p className="wa-cine-lead">
              Continuez à faire défiler : le parfum se révèle, couche après couche.
            </p>
          </div>

          {/* Flacon central + couches de notes */}
          <div className="wa-cine-bottle-wrap">
            <div className="wa-cine-ring" aria-hidden="true" />
            <div className="wa-cine-bottle">
              <Image
                src="/images/products/ambre-royal-v9.webp"
                alt="Flacon WA PERFUMES en verre clair, logo doré imprimé sur le verre, ingrédients autour"
                fill
                sizes="(max-width: 640px) 62vw, 340px"
                loading="lazy"
                className="object-cover object-center"
              />
            </div>
            <ul className="wa-cine-notes">
              {NOTES.map((note, i) => (
                <li
                  key={note.layer}
                  className={`wa-cine-note wa-cine-note--${note.side} wa-cine-note--${i + 1}`}
                  style={{ top: note.top }}
                >
                  <span className="wa-cine-note-layer">{note.layer}</span>
                  <span className="wa-cine-note-detail">{note.detail}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Scène 2 — les couches */}
          <div className="wa-cine-copy wa-cine-copy--layers">
            <p className="wa-eyebrow">Tête · Cœur · Fond</p>
            <h2 className="wa-serif wa-cine-title">
              Les notes se séparent, <em>la signature reste.</em>
            </h2>
            <p className="wa-cine-lead">
              Chaque fragrance WA est composée en trois couches, des premières
              notes fraîches au sillage ambré qui demeure sur la peau.
            </p>
          </div>

          {/* Scène 3 — sortie vers les collections */}
          <div className="wa-cine-copy wa-cine-copy--exit">
            <p className="wa-eyebrow">Signature · Élégance · Unisexe</p>
            <h2 className="wa-serif wa-cine-title">
              Trois collections, <em>une seule signature.</em>
            </h2>
            <p className="wa-cine-lead">
              32 parfums inspirés en 30, 50 et 100 ml, dès 50 DH — paiement à
              la livraison partout au Maroc.
            </p>
            <Link href="/#collections" className="wa-btn-dark wa-cine-cta">
              Découvrir les collections <ArrowRight size={17} aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="wa-cine-progress" aria-hidden="true">
          <span className="wa-cine-progress-bar" />
        </div>
      </div>
    </section>
  );
}
