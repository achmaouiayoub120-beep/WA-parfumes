import Link from 'next/link';
import Footer from '@/components/sections/Footer';

export interface LegalSection {
  title: string;
  paragraphs: string[];
}

export default function LegalPage({
  title,
  intro,
  sections,
}: {
  title: string;
  intro: string;
  sections: LegalSection[];
}) {
  return (
    <>
      <section className="mx-auto w-full max-w-3xl px-6 pb-20 pt-36 md:pt-44">
        <p className="editorial-subtitle mb-4">WA PERFUMES</p>
        <h1 className="heading-section mb-6 text-[var(--color-text)]">{title}</h1>
        <p className="body-large mb-12">{intro}</p>
        <div className="space-y-10">
          {sections.map((section) => (
            <div key={section.title}>
              <h2 className="mb-3 font-[family-name:var(--font-cormorant)] text-2xl text-[var(--color-text)]">
                {section.title}
              </h2>
              {section.paragraphs.map((paragraph) => (
                <p
                  key={paragraph.slice(0, 40)}
                  className="mb-3 text-sm leading-relaxed text-[var(--color-text-muted)]"
                >
                  {paragraph}
                </p>
              ))}
            </div>
          ))}
        </div>
        <nav aria-label="Pages légales" className="mt-16 flex flex-wrap gap-x-8 gap-y-2 border-t border-[var(--color-border-faint)] pt-8">
          <Link href="/mentions-legales" className="inline-flex min-h-[44px] items-center text-xs uppercase tracking-[0.2em] text-[var(--color-text-muted)] hover:text-[var(--color-text)]">
            Mentions légales
          </Link>
          <Link href="/cgv" className="inline-flex min-h-[44px] items-center text-xs uppercase tracking-[0.2em] text-[var(--color-text-muted)] hover:text-[var(--color-text)]">
            Conditions de vente
          </Link>
          <Link href="/confidentialite" className="inline-flex min-h-[44px] items-center text-xs uppercase tracking-[0.2em] text-[var(--color-text-muted)] hover:text-[var(--color-text)]">
            Confidentialité
          </Link>
        </nav>
      </section>
      <Footer />
    </>
  );
}
