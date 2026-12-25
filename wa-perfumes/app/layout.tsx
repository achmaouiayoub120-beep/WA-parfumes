import type { Metadata, Viewport } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";

// Providers
import LenisProvider from "@/providers/LenisProvider";
import ThemeProvider from "@/providers/ThemeProvider";
// UI Components — client components imported directly
import Navigation from "@/components/ui/Navigation";
import CartSlider from "@/components/ui/CartSlider";
import WhatsAppDrawer from "@/components/ui/WhatsAppDrawer";
import PageTransition from "@/components/animations/PageTransition";
import { SITE_URL, SITE_NAME, OG_IMAGE, WHATSAPP_DISPLAY, INSTAGRAM_URL } from "@/lib/constants";

const cormorant = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "WA PERFUMES — Le parfum devient une signature",
    template: "%s | WA PERFUMES",
  },
  description:
    "WA PERFUMES : parfums inspirés pour homme, femme et unisexe, dès 50 DH les 30 ml. Pack Découverte 5×30 ml à 199 DH, paiement à la livraison, livraison partout au Maroc.",
  keywords: [
    "parfum inspiré",
    "parfum Maroc",
    "WA PERFUMES",
    "pack découverte parfum",
    "paiement à la livraison",
  ],
  metadataBase: new URL(SITE_URL),
  alternates: { canonical: SITE_URL },
  openGraph: {
    title: "WA PERFUMES — Le parfum devient une signature",
    description:
      "Parfums inspirés dès 50 DH, Pack Découverte 5×30 ml à 199 DH, paiement à la livraison partout au Maroc.",
    type: "website",
    locale: "fr_MA",
    siteName: SITE_NAME,
    url: SITE_URL,
    images: [
      {
        url: OG_IMAGE,
        width: 1200,
        height: 630,
        alt: "WA PERFUMES — More than a fragrance, a lifestyle",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "WA PERFUMES — Le parfum devient une signature",
    description:
      "Parfums inspirés dès 50 DH, paiement à la livraison partout au Maroc.",
    images: [OG_IMAGE],
  },
};

// Données structurées : uniquement des faits déjà affichés sur le site.
const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: SITE_NAME,
  url: SITE_URL,
  logo: `${SITE_URL}/logo.png`,
  sameAs: [INSTAGRAM_URL],
  contactPoint: {
    "@type": "ContactPoint",
    telephone: WHATSAPP_DISPLAY,
    contactType: "customer service",
    availableLanguage: ["fr"],
  },
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Comment commander chez WA PERFUMES ?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Ajoutez vos parfums au panier ou composez le Pack Découverte, remplissez le formulaire, puis envoyez le message WhatsApp pré-rempli pour confirmer la commande.",
      },
    },
    {
      "@type": "Question",
      name: "Quel est le prix des parfums WA PERFUMES ?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Les parfums sont proposés à 50 DH les 30 ml, 85 DH les 50 ml et 130 DH les 100 ml. Le Pack Découverte de 5 flacons de 30 ml est à 199 DH.",
      },
    },
    {
      "@type": "Question",
      name: "Comment payer et être livré ?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Le paiement s'effectue à la livraison. Nous livrons partout au Maroc ; les modalités sont confirmées sur WhatsApp avant l'expédition.",
      },
    },
    {
      "@type": "Question",
      name: "Les parfums WA PERFUMES sont-ils les produits originaux des marques citées ?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Non. Ce sont des créations inspirées de profils olfactifs connus, sans affiliation avec les marques citées à titre de référence.",
      },
    },
    {
      "@type": "Question",
      name: "Puis-je retourner un produit ?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Pour toute demande de retour, contactez-nous sur WhatsApp : les conditions et modalités vous seront confirmées avant tout renvoi.",
      },
    },
  ],
};

export const viewport: Viewport = {
  themeColor: "#F6ECDC",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="fr"
      className={`${cormorant.variable} ${inter.variable}`}
      suppressHydrationWarning
    >
      <head />
      <body
        className="antialiased min-h-dvh overflow-x-hidden"
        style={{
          backgroundColor: 'var(--color-bg)',
          color: 'var(--color-text)',
        }}
        suppressHydrationWarning
      >
        <script
          dangerouslySetInnerHTML={{
            __html: `document.documentElement.setAttribute('data-theme','light');`,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
        />
        <ThemeProvider>
          <LenisProvider>
            <Navigation />
            <CartSlider />
            <WhatsAppDrawer />
            <main>
              <PageTransition>{children}</PageTransition>
            </main>
          </LenisProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
