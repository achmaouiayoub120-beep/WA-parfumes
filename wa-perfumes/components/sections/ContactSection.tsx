import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, MessageCircle } from 'lucide-react';
import InstagramIcon from '@/components/ui/InstagramIcon';
import ContactBackground from '@/components/sections/ContactBackground';
import RevealOnScroll from '@/components/ui/RevealOnScroll';
import {
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
  WHATSAPP_CONTACT_URL,
  WHATSAPP_DISPLAY,
} from '@/lib/constants';

/**
 * Contact WA PERFUMES — deux canaux réels uniquement :
 * WhatsApp (conseil + confirmation de commande) et Instagram.
 * Aucun horaire, délai ou frais inventé.
 */
export default function ContactSection({ page = false }: { page?: boolean }) {
  const Heading = page ? 'h1' : 'h2';

  return (
    <section
      id="contact"
      aria-label="Contacter WA PERFUMES"
      className={`relative overflow-hidden ${page ? 'pt-28 sm:pt-36' : ''}`}
    >
      {/* Background vidéo fourni par Ayoub : arche champagne, soie, flacon WA */}
      <ContactBackground />
      {/* Halo champagne + anneau orbital, écho de la maquette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 top-10 h-[480px] w-[480px] rounded-full border border-[rgba(168,124,52,0.28)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-24 h-[320px] w-[320px] rounded-full bg-[radial-gradient(circle,rgba(201,164,92,0.30),transparent_65%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 bottom-0 h-[360px] w-[360px] rounded-full bg-[radial-gradient(circle,rgba(236,217,189,0.85),transparent_65%)]"
      />

      <div className="wa-container relative pb-10 pt-4 sm:pb-24">
        <div className="grid items-center gap-7 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          <RevealOnScroll>
            <p className="wa-eyebrow">Contact — WA PERFUMES</p>
            <Heading className="wa-serif mt-4 text-[clamp(2.6rem,9vw,4.6rem)] font-medium leading-[1.02] text-[var(--wa-ink)]">
              Parlons de votre
              <br />
              <em className="italic text-[var(--wa-gold-deep)]">prochaine signature.</em>
            </Heading>
            <p className="wa-lead mt-5 max-w-[520px]">
              Un conseil pour choisir, une question sur une commande, une livraison ?
              Écrivez-nous directement — nous répondons sur WhatsApp, et notre univers
              vit chaque jour sur Instagram.
            </p>

            <div className="mt-6 grid gap-4 sm:mt-8 sm:grid-cols-2">
              <a
                href={WHATSAPP_CONTACT_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Écrire à WA PERFUMES sur WhatsApp au ${WHATSAPP_DISPLAY}`}
                className="group relative flex min-h-[176px] flex-col justify-between overflow-hidden rounded-[1.6rem] bg-[#171310] p-6 text-[#fbf4e7] shadow-[0_30px_60px_-28px_rgba(23,19,16,0.65)] transition-transform duration-500 hover:-translate-y-1"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full bg-[radial-gradient(circle,rgba(201,164,92,0.45),transparent_65%)]"
                />
                <span className="relative flex items-start justify-between">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full border border-[rgba(230,201,140,0.45)] text-[#e6c98c]">
                    <MessageCircle size={22} aria-hidden="true" />
                  </span>
                  <ArrowUpRight
                    size={20}
                    aria-hidden="true"
                    className="text-[#e6c98c] transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </span>
                <span className="relative mt-8 block">
                  <span className="block text-[0.72rem] font-semibold uppercase tracking-[0.28em] text-[#e6c98c]">
                    WhatsApp
                  </span>
                  <span className="wa-serif mt-1.5 block text-[1.55rem] leading-tight">
                    {WHATSAPP_DISPLAY}
                  </span>
                  <span className="mt-1 block text-sm text-[#d8c6a4]">
                    Conseil, commande et confirmation directe.
                  </span>
                </span>
              </a>

              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Suivre WA PERFUMES sur Instagram, ${INSTAGRAM_HANDLE}`}
                className="group wa-glass relative flex min-h-[176px] flex-col justify-between overflow-hidden rounded-[1.6rem] p-6 text-[var(--wa-ink)] transition-transform duration-500 hover:-translate-y-1"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full bg-[radial-gradient(circle,rgba(201,164,92,0.35),transparent_65%)]"
                />
                <span className="relative flex items-start justify-between">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full border border-[rgba(168,124,52,0.45)] text-[var(--wa-gold-deep)]">
                    <InstagramIcon size={22} />
                  </span>
                  <ArrowUpRight
                    size={20}
                    aria-hidden="true"
                    className="text-[var(--wa-gold-deep)] transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </span>
                <span className="relative mt-8 block">
                  <span className="block text-[0.72rem] font-semibold uppercase tracking-[0.28em] text-[var(--wa-gold-deep)]">
                    Instagram
                  </span>
                  <span className="wa-serif mt-1.5 block text-[1.55rem] leading-tight">
                    {INSTAGRAM_HANDLE}
                  </span>
                  <span className="mt-1 block text-sm text-[var(--color-text-muted)]">
                    Nouveautés, inspirations et coulisses de la Maison.
                  </span>
                </span>
              </a>
            </div>

            <p className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-[var(--color-text-muted)]">
              <span>Paiement à la livraison</span>
              <span aria-hidden="true" className="text-[var(--wa-gold)]">◆</span>
              <span>Livraison partout au Maroc</span>
              <span aria-hidden="true" className="text-[var(--wa-gold)]">◆</span>
              <span>Confirmation sur WhatsApp</span>
            </p>
          </RevealOnScroll>

          <RevealOnScroll delay={120}>
            <div className="relative mx-auto w-full max-w-[520px]">
              <div
                aria-hidden="true"
                className="absolute -inset-3 rounded-t-[999px] rounded-b-[2rem] border border-[rgba(168,124,52,0.35)]"
              />
              <div className="relative aspect-[4/3.4] overflow-hidden rounded-t-[999px] rounded-b-[2rem] shadow-[0_40px_80px_-35px_rgba(84,58,26,0.65)] sm:aspect-[5/5.4]">
                <Image
                  src="/images/maison-wa-v4.jpg"
                  alt="WA PERFUMES — flacon en lévitation devant une arche lumineuse, soie champagne et fleurs blanches"
                  fill
                  sizes="(max-width: 1024px) 92vw, 520px"
                  className="object-cover object-center"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[rgba(23,19,16,0.72)] via-[rgba(23,19,16,0.25)] to-transparent p-6 pt-16 text-[#fbf4e7]">
                  <p className="text-[0.7rem] font-semibold uppercase tracking-[0.3em] text-[#e6c98c]">
                    WA PERFUMES
                  </p>
                  <p className="wa-serif mt-1 text-[1.35rem] italic leading-snug">
                    More than a fragrance, a lifestyle
                  </p>
                </div>
              </div>
            </div>
          </RevealOnScroll>
        </div>

        {page && (
          <>
            <div className="mx-auto mt-16 max-w-3xl sm:mt-20">
              <p className="wa-eyebrow text-center">Avant de nous écrire</p>
              <h2 className="wa-h2 mt-3 text-center">Questions fréquentes</h2>
              <div className="mt-10 divide-y divide-[rgba(168,124,52,0.22)] border-y border-[rgba(168,124,52,0.22)]">
                {[
                  {
                    q: 'Comment commander ?',
                    a: 'Ajoutez vos parfums au panier ou composez le Pack Découverte, remplissez le formulaire, puis envoyez le message WhatsApp pré-rempli : nous confirmons votre commande directement avec vous.',
                  },
                  {
                    q: 'Comment se passent le paiement et la livraison ?',
                    a: "Le paiement s'effectue à la livraison. Nous livrons partout au Maroc ; les modalités de votre livraison sont confirmées sur WhatsApp avant l'expédition.",
                  },
                  {
                    q: 'Je ne sais pas quel parfum choisir, pouvez-vous me conseiller ?',
                    a: 'Bien sûr : écrivez-nous sur WhatsApp ou faites le Finder en quatre questions, nous vous proposerons trois créations adaptées à votre goût.',
                  },
                  {
                    q: 'Où suivre les nouveautés WA PERFUMES ?',
                    a: `Sur Instagram, ${INSTAGRAM_HANDLE} : nouvelles créations, inspirations et coulisses de la Maison.`,
                  },
                ].map((item) => (
                  <details key={item.q} className="group">
                    <summary className="wa-serif flex min-h-[52px] cursor-pointer list-none items-center justify-between gap-4 py-5 text-left text-[1.2rem] text-[var(--wa-ink)]">
                      {item.q}
                      <span
                        aria-hidden="true"
                        className="text-[var(--wa-gold-deep)] transition-transform duration-300 group-open:rotate-45"
                      >
                        +
                      </span>
                    </summary>
                    <p className="pb-6 text-sm leading-relaxed text-[var(--color-text-muted)]">
                      {item.a}
                    </p>
                  </details>
                ))}
              </div>
            </div>

            <div className="mt-14 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link href="/#collections" className="wa-btn-dark w-full sm:w-auto">
                Découvrir les collections <ArrowRight size={17} aria-hidden="true" />
              </Link>
              <Link href="/finder" className="wa-btn-ghost w-full sm:w-auto">
                Trouver mon parfum
              </Link>
            </div>
          </>
        )}
      </div>
    </section>
  );
}
