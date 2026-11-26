import { useTranslations } from "next-intl";

import { ArrowDown, ArrowUpRight } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

export default function Hero() {
  const t = useTranslations("Hero");
  return (
    <section
      id="about"
      className="relative flex min-h-screen items-center overflow-hidden px-6 pt-24"
    >
      <div className="absolute left-1/2 top-1/2 -z-10 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-emerald-500/10 blur-[120px]" />

      <div className="mx-auto w-full max-w-5xl py-20">

        <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/5 px-4 py-2">
          <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
          <span className="text-xs text-emerald-400">
            {t("available")}
          </span>
        </div>

        <p className="mb-4 text-sm text-zinc-400">
          {t("greeting")}
        </p>

        <h1 className="mb-6 text-5xl font-bold tracking-tight text-white sm:text-7xl">
          Vasco Rodrigues<span className="text-emerald-400">.</span>
        </h1>

        <h2 className="mb-6 text-2xl font-medium text-zinc-300 sm:text-3xl">
          {t("role")}
        </h2>

        <p className="mb-10 max-w-2xl text-base leading-8 text-zinc-400 sm:text-lg">
          {t("description")}
        </p>

        <div className="flex flex-wrap items-center gap-4">

          <a
            href="#projects"
            className="flex items-center gap-2 rounded-lg bg-emerald-500 px-6 py-3 text-sm font-semibold text-black transition hover:bg-emerald-400"
          >
            {t("projects")}
            <ArrowUpRight size={17} />
          </a>

          <a
            href="#contact"
            className="rounded-lg border border-white/15 px-6 py-3 text-sm font-medium text-white transition hover:bg-white/5"
          >
            {t("contact")}
          </a>

          <a
            href="https://github.com/VascoRodrigues28"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
          >
            <FaGithub className="text-zinc-400 transition hover:text-white" />
          </a>

          <a
            href="https://www.linkedin.com/in/vasco-rodrigues-521b983aa/"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
          >
            <FaLinkedin className="text-zinc-400 transition hover:text-white" />
          </a>
        </div>

        <a
          href="#stack"
          className="mt-24 inline-flex items-center gap-2 text-sm text-zinc-500 transition hover:text-emerald-400"
        >
          {t("explore")}
          <ArrowDown size={16} />
        </a>

      </div>
    </section>
  );
}
