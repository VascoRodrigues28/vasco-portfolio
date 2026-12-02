import { NextIntlClientProvider, hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import type { Metadata, Viewport } from "next";
import { routing } from "@/i18n/routing";
import { person, siteUrl, themeColors } from "@/lib/site";
import { fontVariables } from "@/lib/fonts";
import { themeScript } from "@/lib/theme-script";
import Effects from "@/components/Effects";
import "../globals.css";

type LayoutProps = {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: themeColors.light },
    { media: "(prefers-color-scheme: dark)", color: themeColors.dark },
  ],
  colorScheme: "light dark",
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: Omit<LayoutProps, "children">): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) return {};

  const t = await getTranslations({ locale, namespace: "Metadata" });
  const title = `${person.name} — ${t("jobTitle")}`;
  const description = t("description");

  return {
    metadataBase: new URL(siteUrl),
    title,
    description,
    applicationName: person.name,
    authors: [{ name: person.name, url: person.github }],
    creator: person.name,
    keywords: t.raw("keywords") as string[],
    alternates: {
      canonical: `/${locale}`,
      languages: {
        ...Object.fromEntries(routing.locales.map((l) => [l, `/${l}`])),
        "x-default": `/${routing.defaultLocale}`,
      },
    },
    openGraph: {
      type: "profile",
      firstName: "Vasco",
      lastName: "Rodrigues",
      locale: locale === "pt" ? "pt_PT" : "en_US",
      alternateLocale: locale === "pt" ? "en_US" : "pt_PT",
      url: `/${locale}`,
      siteName: person.name,
      title,
      description,
    },
    twitter: { card: "summary_large_image", title, description },
    robots: { index: true, follow: true },
  };
}

export default async function LocaleLayout({ children, params }: LayoutProps) {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  setRequestLocale(locale);
  const t = await getTranslations("Common");

  return (
    <html lang={locale === "pt" ? "pt-PT" : "en"} className={fontVariables} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <a href="#main" className="skip-link">{t("skip")}</a>
        <div className="cursor-glow" aria-hidden="true" />
        <NextIntlClientProvider>{children}</NextIntlClientProvider>
        <Effects />
      </body>
    </html>
  );
}
