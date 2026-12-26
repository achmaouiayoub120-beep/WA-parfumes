import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import RevealOnScroll from '@/components/ui/RevealOnScroll';

/** Notre Maison — présentation honnête, sans fait inventé. */
export default function MaisonSection() {
  return (
    <div className="wa-container py-10 sm:py-20">
      <div className="grid items-center gap-6 lg:grid-cols-2 lg:gap-10">
        <RevealOnScroll>
          <div className="relative aspect-[16/9] overflow-hidden rounded-[1.8rem] shadow-[0_30px_60px_-28px_rgba(84,58,26,0.55)]">
            <Image
              src="/images/maison-wa-v4.jpg"
              alt="WA PERFUMES — More than a fragrance, a lifestyle : flacon doré en lévitation devant une arche, soie champagne et fleurs blanches"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover object-center"
            />
          </div>
        </RevealOnScroll>
        <RevealOnScroll delay={120}>
          <p className="wa-eyebrow">Notre Maison</p>
          <h2 className="wa-h2 mt-3">
            Plus qu&apos;un parfum,
            <br />
            <em className="italic text-[var(--wa-gold-deep)]">une expérience.</em>
          </h2>
          <p className="mt-4 text-sm font-medium uppercase tracking-[0.28em] text-[var(--wa-gold-deep)]">
            More than a fragrance, a lifestyle
          </p>
          <p className="wa-lead mt-5 max-w-[520px]">
            WA PERFUMES compose des fragrances inspirées de profils olfactifs connus, pensées pour le
            quotidien au Maroc : trois collections — Signature, Élégance et Unisexe — en 30, 50 et 100 ml,
            dès 50 DH, avec paiement à la livraison partout au Royaume.
          </p>
          <p className="mt-4 max-w-[520px] text-sm leading-relaxed text-[var(--color-text-muted)]">
            Nos créations sont des interprétations inspirées, sans affiliation avec les marques citées à
            titre de référence olfactive. Elles ne sont ni les produits originaux de ces marques, ni
            présentées comme tels.
          </p>
          <div className="mt-6 flex flex-wrap gap-3 sm:mt-8">
            <Link href="/#collections" className="wa-btn-dark">
              Découvrir les collections <ArrowRight size={17} aria-hidden="true" />
            </Link>
            <Link href="/finder" className="wa-btn-ghost">
              Trouver mon parfum
            </Link>
          </div>
        </RevealOnScroll>
      </div>
    </div>
  );
}
