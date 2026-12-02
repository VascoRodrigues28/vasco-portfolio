import { use } from "react";
import { useTranslations } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import TechStack from "@/components/TechStack";
import Experience from "@/components/Experience";
import Projects from "@/components/Projects";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import { person, siteUrl } from "@/lib/site";

function PersonJsonLd({ locale }: { locale: string }) {
  const t = useTranslations("Metadata");
  const data = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: person.name,
    url: `${siteUrl}/${locale}`,
    jobTitle: t("jobTitle"),
    description: t("description"),
    sameAs: [person.github, person.linkedin],
    knowsAbout: ["Next.js", "React", "TypeScript", "Python", "FastAPI", "PostgreSQL"],
  };

  return (
    <script
      type="application/ld+json"
      // Escape "<" so the JSON can never close the script tag.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

export default function Home({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = use(params);
  setRequestLocale(locale);

  return (
    <>
      <Navbar />
      <main id="main" tabIndex={-1}>
        <Hero />
        <TechStack />
        <Experience />
        <Projects />
        <Contact />
      </main>
      <Footer />
      <PersonJsonLd locale={locale} />
    </>
  );
}
