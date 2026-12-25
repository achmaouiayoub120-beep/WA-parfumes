import Link from 'next/link';

/**
 * Logo officiel WA PERFUMES — fichier exact fourni par Ayoub,
 * utilisé sans redessin ni déformation (object-contain).
 */
export const OFFICIAL_LOGO_PATH = '/images/logo-wa-perfumes-official-trimmed.png';

export default function Logo({ variant = 'dark' }: { variant?: 'dark' | 'light' }) {
  return (
    <Link href="/" aria-label="WA PERFUMES — Accueil" className="flex min-h-[44px] items-center">
      {/* eslint-disable-next-line @next/next/no-img-element -- logo officiel transparent, ratio préservé */}
      <img
        src={OFFICIAL_LOGO_PATH}
        alt="WA Perfumes"
        className={
          variant === 'light'
            ? 'h-20 w-auto max-w-[190px] object-contain'
            : 'h-14 w-auto max-w-[150px] object-contain'
        }
      />
    </Link>
  );
}
