'use client';

import { useMemo, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  RotateCcw,
  ShoppingBag,
  Sparkles,
} from 'lucide-react';
import type { Product } from '@/data/products/men';
import { ALL_PRODUCTS, PACK_DISCOVERY_PRICE } from '@/lib/products';
import { FRAGRANCE_FAMILIES } from '@/data/products/categories';
import { getCardNotes } from '@/lib/olfactory';
import { useCartStore } from '@/store/useCartStore';
import { useUIStore } from '@/store/useUIStore';

/* ── Quiz olfactif WA PERFUMES ──────────────────────────────────────────
   4 questions, une par écran. Le scoring est transparent : il additionne
   des points sur les vraies données du catalogue (collection, famille,
   notes, occasions, projection) et chaque recommandation affiche les
   critères qui ont compté. Aucun pourcentage de « match » inventé. */

type Answers = {
  pourQui?: string;
  ambiance?: string;
  moment?: string;
  intensite?: string;
};

type Option = {
  value: string;
  label: string;
  hint: string;
  image: string;
  imageAlt: string;
};

type Question = {
  id: keyof Answers;
  eyebrow: string;
  question: string;
  options: Option[];
};

const QUESTIONS: Question[] = [
  {
    id: 'pourQui',
    eyebrow: 'Pour qui',
    question: 'Ce parfum, c’est pour qui ?',
    options: [
      {
        value: 'homme',
        label: 'Pour lui',
        hint: 'Collection Signature',
        image: '/images/collection-signature-v4.jpg',
        imageAlt: 'Flacon WA PERFUMES de la collection Signature',
      },
      {
        value: 'femme',
        label: 'Pour elle',
        hint: 'Collection Élégance',
        image: '/images/collection-elegance-v4.jpg',
        imageAlt: 'Flacon WA PERFUMES de la collection Élégance',
      },
      {
        value: 'unisexe',
        label: 'Pour tous',
        hint: 'Collection Unisexe',
        image: '/images/collection-unisexe-v4.jpg',
        imageAlt: 'Flacon WA PERFUMES de la collection Unisexe',
      },
    ],
  },
  {
    id: 'ambiance',
    eyebrow: 'Ambiance',
    question: 'Quelle ambiance vous attire ?',
    options: [
      {
        value: 'frais',
        label: 'Frais',
        hint: 'Agrumes, mer, propre',
        image: '/images/products/azur-mediterranee-v9.webp',
        imageAlt: 'Univers frais et marin WA PERFUMES',
      },
      {
        value: 'floral',
        label: 'Floral',
        hint: 'Rose, jasmin, lys',
        image: '/images/products/lys-ambre-v8.webp',
        imageAlt: 'Univers floral WA PERFUMES',
      },
      {
        value: 'boise',
        label: 'Boisé',
        hint: 'Cèdre, santal, oud',
        image: '/images/products/nuit-cedre-v9.webp',
        imageAlt: 'Univers boisé WA PERFUMES',
      },
      {
        value: 'epice',
        label: 'Épicé',
        hint: 'Poivre, cannelle, safran',
        image: '/images/products/epice-noire-v9.webp',
        imageAlt: 'Univers épicé WA PERFUMES',
      },
      {
        value: 'sucre',
        label: 'Sucré',
        hint: 'Vanille, caramel, miel',
        image: '/images/products/caramel-absolu-v9.webp',
        imageAlt: 'Univers gourmand WA PERFUMES',
      },
    ],
  },
  {
    id: 'moment',
    eyebrow: 'Moment',
    question: 'Vous le porterez surtout…',
    options: [
      {
        value: 'jour',
        label: 'Le jour',
        hint: 'Bureau, quotidien, sorties',
        image: '/images/products/riviera-soleil-v9.webp',
        imageAlt: 'Lumière du jour WA PERFUMES',
      },
      {
        value: 'soir',
        label: 'Le soir',
        hint: 'Dîners, rendez-vous, nuit',
        image: '/images/products/ambre-nuit-v9.webp',
        imageAlt: 'Ambiance du soir WA PERFUMES',
      },
      {
        value: 'occasion',
        label: 'Les grandes occasions',
        hint: 'Événements, moments qui comptent',
        image: '/images/products/cristal-ambre-v8.webp',
        imageAlt: 'Éclat des grandes occasions WA PERFUMES',
      },
    ],
  },
  {
    id: 'intensite',
    eyebrow: 'Intensité',
    question: 'Quel sillage voulez-vous ?',
    options: [
      {
        value: 'discret',
        label: 'Discret',
        hint: 'Proche de la peau, élégant',
        image: '/images/products/musc-absolu-v7.webp',
        imageAlt: 'Sillage discret WA PERFUMES',
      },
      {
        value: 'present',
        label: 'Présent',
        hint: 'On le remarque, sans excès',
        image: '/images/products/vetiver-eternel-v8.webp',
        imageAlt: 'Sillage présent WA PERFUMES',
      },
      {
        value: 'intense',
        label: 'Intense',
        hint: 'Puissant, on s’en souvient',
        image: '/images/products/or-liquide-v9.webp',
        imageAlt: 'Sillage intense WA PERFUMES',
      },
    ],
  },
];

const AMBIANCE_NOTES: Record<string, string[]> = {
  frais: ['bergamot', 'lemon', 'mandarin', 'citrus', 'grapefruit', 'mint', 'marine', 'sea', 'neroli', 'orange'],
  floral: ['rose', 'jasmine', 'lily', 'iris', 'peony', 'violet', 'lavender', 'tuberose', 'ylang'],
  boise: ['cedar', 'sandalwood', 'oud', 'vetiver', 'wood', 'patchouli', 'leather'],
  epice: ['pepper', 'cinnamon', 'saffron', 'cardamom', 'ginger', 'clove', 'nutmeg'],
  sucre: ['vanilla', 'caramel', 'honey', 'tonka', 'praline', 'amber', 'benzoin'],
};

const AMBIANCE_FAMILIES: Record<string, string[]> = {
  frais: ['fresh', 'aquatic'],
  floral: ['floral'],
  boise: ['woody'],
  epice: ['spicy'],
  sucre: ['gourmand', 'oriental'],
};

const MOMENT_OCCASIONS: Record<string, string[]> = {
  jour: ['daily', 'office', 'casual'],
  soir: ['evening', 'romantic'],
  occasion: ['special', 'formal', 'evening'],
};

const INTENSITY_PROJECTION: Record<string, string[]> = {
  discret: ['intimate', 'moderate'],
  present: ['moderate', 'strong'],
  intense: ['strong', 'enormous'],
};

type Scored = { product: Product; score: number; reasons: string[] };

function scoreProduct(product: Product, answers: Answers): Scored {
  let score = 0;
  const reasons: string[] = [];
  const allNotes = [...product.topNotes, ...product.heartNotes, ...product.baseNotes].map((n) =>
    n.toLowerCase(),
  );

  if (answers.pourQui) {
    if (product.collection === answers.pourQui) {
      score += 40;
      reasons.push(
        answers.pourQui === 'homme'
          ? 'Collection Signature'
          : answers.pourQui === 'femme'
            ? 'Collection Élégance'
            : 'Collection Unisexe',
      );
    } else if (product.collection === 'unisexe') {
      score += 14;
      reasons.push('Aussi en unisexe');
    }
  }

  if (answers.ambiance) {
    const families = AMBIANCE_FAMILIES[answers.ambiance] ?? [];
    if (families.includes(product.fragranceFamily)) {
      score += 22;
      const familyName =
        FRAGRANCE_FAMILIES.find((f) => f.id === product.fragranceFamily)?.nameFr ??
        product.fragranceFamily;
      reasons.push(`Famille ${familyName.toLowerCase()}`);
    }
    const wanted = AMBIANCE_NOTES[answers.ambiance] ?? [];
    const hits = wanted.filter((w) => allNotes.some((n) => n.includes(w)));
    if (hits.length > 0) {
      score += Math.min(18, hits.length * 6);
      reasons.push(`${hits.length} note${hits.length > 1 ? 's' : ''} de votre ambiance`);
    }
  }

  if (answers.moment) {
    const wanted = MOMENT_OCCASIONS[answers.moment] ?? [];
    const hits = wanted.filter((o) => product.occasions.includes(o));
    if (hits.length > 0) {
      score += hits.length * 7;
      reasons.push(
        answers.moment === 'jour'
          ? 'Pensé pour le jour'
          : answers.moment === 'soir'
            ? 'Pensé pour le soir'
            : 'Pour les grandes occasions',
      );
    }
  }

  if (answers.intensite) {
    const wanted = INTENSITY_PROJECTION[answers.intensite] ?? [];
    if (wanted[0] === product.projection) {
      score += 14;
      reasons.push(
        answers.intensite === 'discret'
          ? 'Sillage discret'
          : answers.intensite === 'present'
            ? 'Sillage présent'
            : 'Sillage intense',
      );
    } else if (wanted.includes(product.projection)) {
      score += 8;
    }
  }

  return { product, score, reasons };
}

function recommend(answers: Answers): Scored[] {
  return ALL_PRODUCTS.map((p) => scoreProduct(p, answers))
    .sort((a, b) => b.score - a.score || a.product.name.localeCompare(b.product.name))
    .slice(0, 3);
}

export default function PerfumeFinder() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Answers>({});
  const [done, setDone] = useState(false);
  const reduceMotion = useReducedMotion();
  const addItem = useCartStore((s) => s.addItem);
  const openCart = useUIStore((s) => s.openCart);

  const results = useMemo(() => (done ? recommend(answers) : []), [done, answers]);
  const question = QUESTIONS[step];
  const progress = done ? 100 : ((step + (answers[question.id] ? 1 : 0)) / QUESTIONS.length) * 100;

  const choose = (value: string) => {
    const next = { ...answers, [question.id]: value };
    setAnswers(next);
    window.setTimeout(
      () => {
        if (step < QUESTIONS.length - 1) setStep(step + 1);
        else setDone(true);
      },
      reduceMotion ? 0 : 260,
    );
  };

  const restart = () => {
    setAnswers({});
    setStep(0);
    setDone(false);
  };

  const addToCart = (product: Product) => {
    const volume = product.volumes[0];
    addItem(product, volume.size, volume.price);
    openCart();
  };

  const fade = reduceMotion
    ? { initial: { opacity: 0 }, animate: { opacity: 1 }, exit: { opacity: 0 } }
    : {
        initial: { opacity: 0, y: 26 },
        animate: { opacity: 1, y: 0 },
        exit: { opacity: 0, y: -18 },
      };

  return (
    <main className="relative overflow-x-clip px-5 pb-14 pt-[92px] sm:px-8 sm:pb-20 sm:pt-24 md:pt-36">
      {/* Halo champagne + arche décorative */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-10 h-[560px] w-[min(92vw,760px)] -translate-x-1/2 rounded-t-full border border-[rgba(168,124,52,0.22)]" />
        <div className="absolute left-1/2 top-24 h-[460px] w-[min(80vw,620px)] -translate-x-1/2 rounded-t-full border border-[rgba(168,124,52,0.14)]" />
        <div className="absolute -right-24 top-40 h-72 w-72 rounded-full bg-[rgba(201,164,92,0.18)] blur-3xl" />
        <div className="absolute -left-24 bottom-10 h-72 w-72 rounded-full bg-[rgba(236,217,189,0.55)] blur-3xl" />
      </div>

      <div className="relative mx-auto w-full max-w-5xl">
        {/* En-tête + progression */}
        <div className="text-center">
          <p className="wa-eyebrow">Finder WA PERFUMES</p>
          <h1 className="wa-serif mt-2 text-[1.7rem] font-medium leading-[1.08] text-[var(--wa-ink)] sm:mt-3 sm:text-5xl md:text-6xl">
            {done ? 'Votre signature olfactive' : 'Trouvez votre parfum'}
          </h1>
          <p className="mx-auto mt-2 max-w-xl text-[0.9rem] leading-snug text-[#6b5d4f] sm:mt-4 sm:text-[0.98rem] sm:leading-relaxed">
            {done
              ? 'Trois créations choisies selon vos réponses, parmi les 32 parfums du catalogue.'
              : 'Quatre questions, une minute — et nous choisissons dans le catalogue selon vos goûts.'}
          </p>
        </div>

        <div className="mx-auto mt-5 max-w-xl sm:mt-8" aria-hidden="true">
          <div className="h-[3px] overflow-hidden rounded-full bg-[rgba(168,124,52,0.18)]">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#c9a45c] to-[#7d5a20] transition-[width] duration-500 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>
          <div className="mt-3 flex items-center justify-between text-[0.72rem] font-semibold uppercase tracking-[0.22em] text-[#8a6a35]">
            <span>{done ? 'Résultat' : `Question ${step + 1} / ${QUESTIONS.length}`}</span>
            <span>{done ? '4 réponses' : question.eyebrow}</span>
          </div>
        </div>

        <AnimatePresence mode="wait">
          {!done ? (
            <motion.section
              key={`q-${step}`}
              {...fade}
              transition={{ duration: reduceMotion ? 0.01 : 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="mx-auto mt-6 max-w-3xl sm:mt-10"
              aria-live="polite"
            >
              <h2 className="wa-serif text-center text-[1.55rem] font-medium leading-tight text-[var(--wa-ink)] sm:text-4xl">
                {question.question}
              </h2>

              <div
                className={`mt-5 grid gap-2.5 sm:mt-8 sm:gap-4 ${
                  question.options.length > 3 ? 'grid-cols-2' : 'grid-cols-1 sm:grid-cols-3'
                }`}
                role="radiogroup"
                aria-label={question.question}
              >
                {question.options.map((option, index) => {
                  const selected = answers[question.id] === option.value;
                  const wide =
                    question.options.length > 3 && index === question.options.length - 1;
                  return (
                    <button
                      key={option.value}
                      type="button"
                      role="radio"
                      aria-checked={selected}
                      onClick={() => choose(option.value)}
                      className={`group relative ${question.options.length > 3 ? 'min-h-[98px]' : 'min-h-[104px]'} overflow-hidden rounded-[1.4rem] text-left shadow-[0_18px_40px_-22px_rgba(84,58,26,0.55)] transition duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#a87c34] focus-visible:ring-offset-2 sm:min-h-[190px] ${
                        wide ? 'col-span-2 sm:col-span-1' : ''
                      } ${question.options.length > 3 ? 'sm:col-span-1' : ''} ${
                        selected
                          ? 'ring-2 ring-[#a87c34] ring-offset-2 ring-offset-[#f6ecdc]'
                          : 'hover:-translate-y-1'
                      }`}
                    >
                      <Image
                        src={option.image}
                        alt={option.imageAlt}
                        fill
                        sizes="(max-width: 640px) 50vw, 300px"
                        className="object-cover transition duration-700 group-hover:scale-105"
                      />
                      <span className="absolute inset-0 bg-gradient-to-t from-[rgba(23,19,16,0.82)] via-[rgba(23,19,16,0.18)] to-transparent" />
                      <span className="absolute inset-x-0 bottom-0 flex min-h-[56px] items-end justify-between gap-2 p-3.5 sm:p-4">
                        <span>
                          <span className="block text-[1.02rem] font-semibold leading-tight text-[#fff8ea]">
                            {option.label}
                          </span>
                          <span className="mt-1 block text-[0.8rem] leading-snug text-[rgba(255,248,234,0.82)]">
                            {option.hint}
                          </span>
                        </span>
                        <span
                          className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition ${
                            selected
                              ? 'border-[#e7c87e] bg-[#c9a45c] text-[#171310]'
                              : 'border-[rgba(255,248,234,0.55)] text-[#fff8ea]'
                          }`}
                        >
                          {selected ? <Check size={16} /> : <ArrowRight size={16} />}
                        </span>
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="mt-5 flex items-center justify-between sm:mt-8">
                <button
                  type="button"
                  onClick={() => setStep(Math.max(0, step - 1))}
                  disabled={step === 0}
                  className="inline-flex min-h-[48px] items-center gap-2 rounded-full px-4 text-sm font-semibold text-[#6b5d4f] transition enabled:hover:text-[var(--wa-ink)] disabled:opacity-0"
                >
                  <ArrowLeft size={17} /> Retour
                </button>
                <p className="hidden text-[0.8rem] text-[#8a7a63] sm:block">
                  Touchez une carte pour continuer
                </p>
                <button
                  type="button"
                  onClick={restart}
                  className="inline-flex min-h-[48px] items-center gap-2 rounded-full px-4 text-sm font-semibold text-[#6b5d4f] transition hover:text-[var(--wa-ink)]"
                >
                  <RotateCcw size={16} /> Recommencer
                </button>
              </div>
            </motion.section>
          ) : (
            <motion.section
              key="result"
              {...fade}
              transition={{ duration: reduceMotion ? 0.01 : 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="mt-6 sm:mt-10"
              aria-live="polite"
            >
              {results[0] && (
                <article className="wa-glass grid overflow-hidden rounded-[1.8rem] md:grid-cols-2">
                  <div className="relative aspect-[5/4] w-full sm:aspect-[4/5] sm:max-h-[560px] md:aspect-auto md:min-h-[520px]">
                    <Image
                      src={results[0].product.image}
                      alt={results[0].product.imageAlt ?? `Flacon ${results[0].product.name}`}
                      fill
                      priority
                      unoptimized
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover"
                    />
                    <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-[rgba(23,19,16,0.82)] px-3.5 py-2 text-[0.72rem] font-semibold uppercase tracking-[0.18em] text-[#f3dfae]">
                      <Sparkles size={14} /> Notre premier choix
                    </span>
                  </div>
                  <div className="flex flex-col justify-center p-5 sm:p-9 lg:p-11">
                    <p className="wa-eyebrow">
                      {results[0].product.collection === 'homme'
                        ? 'Collection Signature'
                        : results[0].product.collection === 'femme'
                          ? 'Collection Élégance'
                          : 'Collection Unisexe'}
                    </p>
                    <h2 className="wa-serif mt-3 text-4xl font-medium leading-[1.05] text-[var(--wa-ink)] sm:text-5xl">
                      {results[0].product.name.replace(/^WA\s+/, '')}
                    </h2>
                    <p className="mt-3 text-sm italic text-[#6b5d4f]">
                      Inspiré de {results[0].product.inspiredBy} — sans affiliation avec la
                      marque citée.
                    </p>
                    {getCardNotes(results[0].product, 3).length > 0 && (
                      <p className="mt-4 text-[0.8rem] font-semibold uppercase tracking-[0.18em] text-[#8a6a35]">
                        {getCardNotes(results[0].product, 3).join(' · ')}
                      </p>
                    )}
                    <ul className="mt-5 flex flex-wrap gap-2" aria-label="Pourquoi ce choix">
                      {results[0].reasons.map((reason) => (
                        <li
                          key={reason}
                          className="inline-flex items-center gap-1.5 rounded-full border border-[rgba(168,124,52,0.35)] bg-[rgba(255,253,248,0.65)] px-3 py-1.5 text-[0.8rem] font-medium text-[#5c4a2e]"
                        >
                          <Check size={13} className="text-[#a87c34]" /> {reason}
                        </li>
                      ))}
                    </ul>
                    <p className="mt-6 text-[1.05rem] font-semibold text-[var(--wa-ink)]">
                      dès {results[0].product.volumes[0].price} DH
                      <span className="mt-1 block text-[0.82rem] font-medium text-[#6b5d4f] sm:ml-2 sm:mt-0 sm:inline sm:text-sm">
                        {results[0].product.volumes
                          .map((v) => `${v.size} · ${v.price} DH`)
                          .join('  —  ')}
                      </span>
                    </p>
                    <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                      <button
                        type="button"
                        onClick={() => addToCart(results[0].product)}
                        className="wa-btn-dark flex-1"
                      >
                        <ShoppingBag size={17} /> Ajouter 30ml —{' '}
                        {results[0].product.volumes[0].price} DH
                      </button>
                      <Link href={`/product/${results[0].product.slug}`} className="wa-btn-ghost flex-1">
                        Voir le parfum
                      </Link>
                    </div>
                  </div>
                </article>
              )}

              <h3 className="wa-serif mt-12 text-center text-2xl font-medium text-[var(--wa-ink)] sm:text-3xl">
                Deux autres créations pour vous
              </h3>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {results.slice(1).map(({ product, reasons }) => (
                  <article key={product.id} className="wa-card overflow-hidden">
                    <div className="flex">
                      <div className="relative min-h-[190px] w-[38%] shrink-0">
                        <Image
                          src={product.image}
                          alt={product.imageAlt ?? `Flacon ${product.name}`}
                          fill
                          unoptimized
                          sizes="(max-width: 640px) 38vw, 220px"
                          className="object-cover"
                        />
                      </div>
                      <div className="min-w-0 flex-1 p-5">
                        <h4 className="wa-serif text-[1.35rem] font-medium leading-tight text-[var(--wa-ink)]">
                          {product.name.replace(/^WA\s+/, '')}
                        </h4>
                        <p className="mt-1 truncate text-[0.82rem] italic text-[#6b5d4f]">
                          Inspiré de {product.inspiredBy}
                        </p>
                        <p className="mt-2.5 text-[0.8rem] leading-relaxed text-[#6b5d4f]">
                          {reasons.slice(0, 2).join(' · ')}
                        </p>
                        <p className="mt-3 font-semibold text-[var(--wa-ink)]">
                          dès {product.volumes[0].price} DH
                          <span className="ml-1.5 text-[0.82rem] font-medium text-[#6b5d4f]">
                            · {product.volumes[0].size}
                          </span>
                        </p>
                        <div className="mt-4 flex flex-wrap gap-2">
                          <button
                            type="button"
                            onClick={() => addToCart(product)}
                            className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-full bg-[var(--wa-ink)] px-4 text-[0.85rem] font-semibold text-[#fbf4e7] transition hover:bg-[#33261a]"
                          >
                            <ShoppingBag size={15} /> Ajouter
                          </button>
                          <Link
                            href={`/product/${product.slug}`}
                            className="inline-flex min-h-[48px] flex-1 items-center justify-center rounded-full border border-[rgba(27,20,14,0.28)] px-4 text-[0.85rem] font-semibold text-[var(--wa-ink)] transition hover:bg-[rgba(255,253,248,0.9)]"
                          >
                            Voir
                          </Link>
                        </div>
                      </div>
                    </div>
                  </article>
                ))}
              </div>

              <div className="wa-glass mt-8 flex flex-col items-center gap-4 rounded-[1.6rem] p-6 text-center sm:flex-row sm:text-left">
                <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-2xl">
                  <Image
                    src="/images/discovery-box-v4.jpg"
                    alt="Coffret découverte WA PERFUMES, cinq flacons"
                    fill
                    sizes="80px"
                    className="object-cover"
                  />
                </div>
                <div className="flex-1">
                  <h3 className="wa-serif text-xl font-medium text-[var(--wa-ink)]">
                    Vous hésitez encore ?
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-[#6b5d4f]">
                    Le coffret découverte réunit 5 parfums en 30ml pour {PACK_DISCOVERY_PRICE} DH —
                    testez vos favoris avant de choisir votre grand flacon.
                  </p>
                </div>
                <Link href="/pack-decouverte" className="wa-btn-dark w-full shrink-0 sm:w-auto">
                  Découvrir le coffret <ArrowRight size={16} />
                </Link>
              </div>

              <div className="mt-9 flex flex-col items-center gap-3">
                <button
                  type="button"
                  onClick={restart}
                  className="inline-flex min-h-[52px] items-center gap-2 rounded-full border border-[rgba(27,20,14,0.28)] bg-[rgba(255,253,248,0.55)] px-6 text-sm font-semibold text-[var(--wa-ink)] transition hover:bg-[rgba(255,253,248,0.9)]"
                >
                  <RotateCcw size={16} /> Refaire le test
                </button>
                <p className="max-w-lg text-center text-[0.78rem] leading-relaxed text-[#8a7a63]">
                  Sélection calculée à partir de vos réponses et des données du catalogue
                  (collection, famille, notes, occasions, sillage) — aucun pourcentage inventé.
                </p>
              </div>
            </motion.section>
          )}
        </AnimatePresence>
      </div>
    </main>
  );
}
