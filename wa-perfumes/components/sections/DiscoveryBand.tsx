import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Gift, HandCoins, Truck } from 'lucide-react';
import RevealOnScroll from '@/components/ui/RevealOnScroll';

const PERKS = [
  { icon: Gift, label: 'Cadeau idéal' },
  { icon: Truck, label: 'Livraison partout au Maroc' },
  { icon: HandCoins, label: 'Paiement à la livraison' },
];

export default function DiscoveryBand() {
  return (
    <div className="wa-container pb-10 sm:pb-20">
      <RevealOnScroll>
        <div className="wa-glass relative overflow-hidden rounded-[1.8rem]">
          <div className="grid lg:grid-cols-[1.05fr_1.2fr_0.9fr]">
            <div className="relative z-10 flex flex-col justify-center p-5 sm:p-10">
              <h2 className="wa-h2">Discovery Box</h2>
              <p className="wa-lead mt-3">Explorez cinq univers. Trouvez votre signature.</p>
              <p className="mt-2 text-sm text-[var(--color-text-muted)]">
                Composez votre coffret de 5 flacons de 30 ml parmi les trois collections.
              </p>
              <div className="mt-5 flex flex-wrap items-center gap-4 sm:mt-7">
                <Link href="/pack-decouverte" className="wa-btn-dark">
                  Découvrir la box <ArrowRight size={17} aria-hidden="true" />
                </Link>
                <span className="wa-serif flex h-[64px] w-[64px] rotate-[-6deg] items-center justify-center rounded-full bg-gradient-to-br from-[#e6c98c] via-[#c9a45c] to-[#a87c34] text-center text-[1.05rem] font-bold leading-none text-[#2a1c08] shadow-[0_16px_30px_-12px_rgba(125,90,32,0.7)]">
                  199
                  <br />
                  DH
                </span>
              </div>
            </div>
            <div className="relative min-h-[190px] sm:min-h-[240px] lg:min-h-[320px]">
              <Image
                src="/images/discovery-box-v4.jpg"
                alt="Coffret Discovery Box WA PERFUMES et ses cinq flacons de 30 ml"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[rgba(251,244,231,0.5)] to-transparent" />
            </div>
            <ul className="relative z-10 flex flex-row items-stretch justify-around gap-2 p-5 sm:p-8 lg:flex-col lg:justify-center lg:gap-6">
              {PERKS.map(({ icon: Icon, label }) => (
                <li key={label} className="flex flex-1 flex-col items-center gap-2 text-center lg:flex-row lg:text-left">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[rgba(168,124,52,0.4)] bg-[rgba(255,253,248,0.7)] text-[var(--wa-gold-deep)]">
                    <Icon size={21} strokeWidth={1.7} aria-hidden="true" />
                  </span>
                  <span className="text-[0.8rem] font-semibold leading-snug text-[var(--wa-ink)]">{label}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </RevealOnScroll>
    </div>
  );
}
