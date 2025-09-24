import type { Metadata } from "next";
import { getDict, Locale } from "@/i18n/dictionaries";
import Link from "next/link";
import "../globals.css";
import { use } from "react";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const dict = getDict(locale as Locale);
  return {
    title: dict.seo.title,
    description: dict.seo.description,
    keywords: dict.seo.keywords,
    openGraph: {
      title: dict.seo.title,
      description: dict.seo.description,
      type: "website",
      url: `/${locale}`,
    },
    alternates: {
      languages: {
        en: "/en",
        fr: "/fr",
      },
    },
  };
}

export default function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = use(params) as { locale: Locale };
  return (
    <div className="antialiased min-h-dvh bg-gradient-to-b from-neutral-950 via-neutral-900 to-neutral-950 text-white">
      <script
        type="application/ld+json"
        suppressHydrationWarning
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Organization",
            name: "AI.video",
            areaServed: "CH",
            address: { addressCountry: "CH" },
            serviceArea: "CH",
            offers: {
              "@type": "AggregateOffer",
              priceCurrency: "CHF",
              offers: [
                { "@type": "Offer", name: "Starter", price: "190" },
                { "@type": "Offer", name: "Pro", price: "490" },
                { "@type": "Offer", name: "Premium", price: "890" },
              ],
            },
            service: {
              "@type": "Service",
              name:
                locale === "fr"
                  ? "Production de vidéos marketing IA"
                  : "AI video marketing production",
            },
          }),
        }}
      />
      <header className="sticky top-0 z-50 backdrop-blur supports-[backdrop-filter]:bg-black/40 border-b border-white/10">
        <nav className="container mx-auto max-w-6xl px-4 py-3 flex items-center justify-between">
          <Link href={`/${locale}`} className="font-semibold tracking-tight">
            AI.video
          </Link>
          <div className="flex items-center gap-4 text-sm">
            <Link href={`/${locale}#offers`} className="hover:opacity-80">
              {locale === "fr" ? "Offres" : "Offers"}
            </Link>
            <Link href={`/${locale}/contact`} className="hover:opacity-80">
              {locale === "fr" ? "Contact" : "Contact"}
            </Link>
            <Link
              href={locale === "fr" ? "/en" : "/fr"}
              className="rounded-full border border-white/20 px-3 py-1 hover:bg-white/10"
            >
              {locale === "fr" ? "EN" : "FR"}
            </Link>
          </div>
        </nav>
      </header>
      {children}
      <footer className="border-t border-white/10 mt-24">
        <div className="container mx-auto max-w-6xl px-4 py-10 text-sm text-white/70 flex items-center justify-between">
          <p>© {new Date().getFullYear()} AI.video</p>
          <div className="flex gap-4">
            <Link href={`/${locale}/contact`} className="hover:opacity-80">
              Contact
            </Link>
            <Link href={`/${locale}/portfolio`} className="hover:opacity-80">
              Portfolio
            </Link>
            <Link href={`/${locale}/blog`} className="hover:opacity-80">
              Blog
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
