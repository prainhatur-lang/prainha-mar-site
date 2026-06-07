import type { Metadata } from "next";
import { DM_Serif_Display, Hanken_Grotesk } from "next/font/google";
import "../globals.css";
import { i18n, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { SiteNav } from "@/components/site-nav";
import { SiteFooter } from "@/components/site-footer";
import { SunsetIntro } from "@/components/sunset-intro";
import { FloatingReserve } from "@/components/floating-reserve";
import { path } from "@/lib/site";

const display = DM_Serif_Display({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-display-src",
  display: "swap",
});

const hanken = Hanken_Grotesk({
  subsets: ["latin"],
  variable: "--font-hanken",
  display: "swap",
});

export async function generateStaticParams() {
  return i18n.locales.map((lang) => ({ lang }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: Locale }>;
}): Promise<Metadata> {
  const { lang } = await params;
  const dict = await getDictionary(lang);
  return {
    metadataBase: new URL("https://www.prainhabar.com"),
    title: { default: dict.meta.title, template: "%s · Prainha Bar" },
    description: dict.meta.description,
    alternates: {
      canonical: `/${lang}`,
      languages: { pt: "/pt", en: "/en" },
    },
    openGraph: {
      title: dict.meta.title,
      description: dict.meta.description,
      type: "website",
      locale: lang === "pt" ? "pt_BR" : "en_US",
      siteName: "Prainha Bar",
      images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "Prainha Bar — o pôr do sol de Sergipe" }],
    },
    twitter: {
      card: "summary_large_image",
      title: dict.meta.title,
      description: dict.meta.description,
      images: ["/og.jpg"],
    },
    icons: { icon: "/icon.svg" },
  };
}

export default async function LangLayout({
  children,
  params,
}: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  const dict = await getDictionary(lang as Locale);

  return (
    <html lang={lang} className={`${display.variable} ${hanken.variable}`}>
      <body>
        <SunsetIntro />
        <SiteNav lang={lang as Locale} dict={dict} />
        <main>{children}</main>
        <SiteFooter lang={lang as Locale} dict={dict} />
        <FloatingReserve href={path(lang as Locale, "reservas")} label={dict.nav.reserve} />
      </body>
    </html>
  );
}
