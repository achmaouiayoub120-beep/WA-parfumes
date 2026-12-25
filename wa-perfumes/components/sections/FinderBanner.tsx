import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import RevealOnScroll from '@/components/ui/RevealOnScroll';

export default function FinderBanner() {
  return (
    <div className="wa-container pb-16 sm:pb-20">
      <RevealOnScroll>
        <div className="wa-glass relative overflow-hidden rounded-[1.8rem]">
          <div className="grid md:grid-cols-2">
            <div className="relative z-10 flex flex-col justify-center p-7 sm:p-10 lg:p-12">
              <p className="wa-eyebrow">Finder WA PERFUMES</p>
              <h2 className="wa-h2 mt-3">Trouver votre parfum</h2>
              <p className="wa-lead mt-3 max-w-[420px]">
                Répondez à quelques questions et découvrez votre fragrance idéale.
              </p>
              <div className="mt-7">
                <Link href="/finder" className="wa-btn-dark">
                  Commencer le test <ArrowRight size={17} aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="relative min-h-[260px] md:min-h-[340px]">
              <Image
                src="/images/finder.jpg"
                alt="Flacon WA PERFUMES dans une lumière dorée et florale"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[rgba(251,244,231,0.55)] to-transparent md:from-[rgba(251,244,231,0.85)]" />
              <p className="wa-serif absolute bottom-6 right-6 text-right text-[1.4rem] italic leading-snug text-[#fff8ea] drop-shadow-[0_2px_14px_rgba(23,15,9,0.65)] sm:text-[1.7rem]">
                Your Scent.
                <br />
                Your Signature.
              </p>
            </div>
          </div>
        </div>
      </RevealOnScroll>
    </div>
  );
}
