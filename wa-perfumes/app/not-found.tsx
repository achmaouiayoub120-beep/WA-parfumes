import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import Footer from '@/components/sections/Footer';
import { OFFICIAL_LOGO_PATH } from '@/components/ui/Logo';

export const metadata: Metadata = {
  title: 'Page introuvable',
  description:
    'Cette page n’existe pas ou a été déplacée. Retrouvez nos collections WA PERFUMES et le Finder olfactif.',
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <>
      <main className="wa-container pb-20 pt-28 sm:pt-36">
        <div className="relative overflow-hidden rounded-[1.8rem] shadow-[0_30px_60px_-28px_rgba(84,58,26,0.55)]">
          <Image
            src="/images/maison-wa-v4.jpg"
            alt=""
            fill
            sizes="(max-width: 768px) 92vw, 1200px"
            className="object-cover object-[68%_center]"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[rgba(250,243,230,0.96)] via-[rgba(250,243,230,0.82)] to-[rgba(250,243,230,0.25)]" />
          <div className="relative flex min-h-[520px] flex-col justify-center p-6 sm:min-h-[560px] sm:p-12">
            {/* eslint-disable-next-line @next/next/no-img-element -- logo officiel exact, ratio préservé */}
            <img
              src={OFFICIAL_LOGO_PATH}
              alt="WA Perfumes"
              className="h-16 w-auto max-w-[180px] object-contain object-left sm:h-20"
            />
            <p className="wa-eyebrow mt-8">Erreur 404</p>
            <h1 className="wa-serif mt-3 max-w-[560px] text-[2.4rem] font-medium leading-[1.05] text-[var(--wa-ink)] sm:text-[3.4rem]">
              Cette page s’est évaporée.
            </h1>
            <p className="wa-lead mt-4 max-w-[480px]">
              Le lien que vous avez suivi n’existe plus ou a été déplacé.
              Votre prochaine signature, elle, est toujours là.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/collections/homme" className="wa-btn-dark">
                Découvrir les collections
              </Link>
              <Link href="/finder" className="wa-btn-ghost">
                Trouver mon parfum
              </Link>
              <Link href="/" className="wa-btn-ghost">
                Retour à l’accueil
              </Link>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
