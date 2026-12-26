const FAQ = [
  {
    question: 'Comment commander chez WA PERFUMES ?',
    answer:
      'Ajoutez vos parfums au panier ou composez le Pack Découverte, remplissez le formulaire, puis envoyez le message WhatsApp pré-rempli pour confirmer la commande.',
  },
  {
    question: 'Quel est le prix des parfums WA PERFUMES ?',
    answer:
      'Les parfums sont proposés à 50 DH les 30 ml, 85 DH les 50 ml et 130 DH les 100 ml. Le Pack Découverte de 5 flacons de 30 ml est à 199 DH.',
  },
  {
    question: 'Comment payer et être livré ?',
    answer:
      "Le paiement s'effectue à la livraison. Nous livrons partout au Maroc ; les modalités sont confirmées sur WhatsApp avant l'expédition.",
  },
  {
    question: 'Les parfums WA PERFUMES sont-ils les produits originaux des marques citées ?',
    answer:
      'Non. Ce sont des créations inspirées de profils olfactifs connus, sans affiliation avec les marques citées à titre de référence.',
  },
  {
    question: 'Puis-je retourner un produit ?',
    answer:
      "Pour toute demande de retour, contactez-nous sur WhatsApp : les conditions et modalités vous seront confirmées avant tout renvoi.",
  },
];

export default function FaqSection() {
  return (
    <section aria-label="Questions fréquentes" className="mx-auto w-full max-w-3xl px-6 py-12 sm:py-20">
      <p className="editorial-subtitle mb-4 text-center">Questions fréquentes</p>
      <h2 className="heading-section mb-8 sm:mb-12 text-center text-[var(--color-text)]">
        Avant de commander
      </h2>
      <div className="divide-y divide-[var(--color-border-faint)] border-y border-[var(--color-border-faint)]">
        {FAQ.map((item) => (
          <details key={item.question} className="group">
            <summary className="flex min-h-[44px] cursor-pointer list-none items-center justify-between gap-4 py-4 text-left sm:py-5 font-[family-name:var(--font-cormorant)] text-xl text-[var(--color-text)]">
              {item.question}
              <span aria-hidden="true" className="text-[var(--color-accent)] transition-transform group-open:rotate-45">
                +
              </span>
            </summary>
            <p className="pb-6 text-sm leading-relaxed text-[var(--color-text-muted)]">
              {item.answer}
            </p>
          </details>
        ))}
      </div>
    </section>
  );
}
