import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import RevealOnScroll from '@/components/ui/RevealOnScroll';

export default function FinderBanner() {
  return (
    <div className="wa-container pb-10 sm:pb-20">
      <RevealOnScroll>
        <div className="wa-glass relative overflow-hidden rounded-[1.8rem]">
          <div className="grid md:grid-cols-2">
            <div className="relative z-10 flex flex-col justify-center p-5 sm:p-10 lg:p-12">
              <p className="wa-eyebrow">Finder WA PERFUMES</p>
              <h2 className="wa-h2 mt-3">Votre parfum, en quatre questions</h2>
              <p className="wa-lead mt-3 max-w-[420px]">
                Pour qui, quelle ambiance, quel moment, quel sillage — une minute,
                et nous choisissons trois créations pour vous dans le catalogue.
              </p>
              <ul className="mt-5 flex flex-wrap gap-2" aria-hidden="true">
                {['Pour qui', 'Ambiance', 'Moment', 'Intensité'].map((label, i) => (
                  <li
                    key={label}
                    className="rounded-full border border-[rgba(168,124,52,0.35)] bg-[rgba(255,253,248,0.6)] px-3 py-1.5 text-[0.78rem] font-semibold text-[#5c4a2e]"
                  >
                    {i + 1}. {label}
                  </li>
                ))}
              </ul>
              <div className="mt-5 sm:mt-7">
                <Link href="/finder" className="wa-btn-dark w-full sm:w-auto">
                  Commencer le test <ArrowRight size={17} aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="relative min-h-[160px] sm:min-h-[260px] md:min-h-[340px]">
              <Image
                src="/images/finder-v4.jpg"
                alt="Flacon WA PERFUMES dans une lumière dorée et florale"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[rgba(251,244,231,0.55)] to-transparent md:from-[rgba(251,244,231,0.85)]" />
            </div>
          </div>
        </div>
      </RevealOnScroll>
    </div>
  );
}
