
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import TechStack from "@/components/TechStack";
import Experience from "@/components/Experience";
import Projects from "@/components/Projects";
import { ArrowUpRight } from "lucide-react";
import { useTranslations } from "next-intl";

export default function Home() {
  const t = useTranslations("Contact");

  return (
    <main className="min-h-screen bg-[#09090b] text-white">
      <Navbar />
      <Hero />
      <TechStack />
      <Experience />
      <Projects />
      <section id="contact" aria-labelledby="contact-title" tabIndex={-1} className="px-6 py-24">
        <div className="mx-auto max-w-5xl border-t border-white/10 pt-12">
          <h2 id="contact-title" className="text-3xl font-bold sm:text-4xl">
            {t("title")}<span className="text-emerald-400">.</span>
          </h2>
          <a
            href="https://www.linkedin.com/in/vasco-rodrigues-521b983aa/"
            className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-4 py-2 text-sm font-medium text-emerald-400 transition-colors hover:bg-emerald-500/20 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-400"
          >
            {t("linkedin")}
            <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </div>
      </section>
    </main>
  );
}
