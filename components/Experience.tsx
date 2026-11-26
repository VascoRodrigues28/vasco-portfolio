import { useTranslations } from "next-intl";

const jobs = [
  { key: "fashable", company: "Fashable", dates: "Fev 2026 – Jul 2026", stack: ["Next.js", "React", "TypeScript", "FastAPI", "Azure"] },
  { key: "otimaIdeia", company: "Ótima Ideia", dates: "Abr 2024 – Jul 2024", stack: ["WordPress", "IA"] },
  { key: "novibelo", company: "Novibelo", dates: "Mai 2023 – Jul 2023", stack: ["CNC", "SolidWorks"] },
] as const;

export default function Experience() {
  const t = useTranslations("Experience");

  return (
    <section id="experience" className="px-6 py-24">
      <div className="mx-auto max-w-5xl">
        <div className="mb-14">
          <span className="text-sm font-medium text-emerald-400">02. {t("subtitle")}</span>
          <h2 className="mt-3 text-3xl font-bold text-white sm:text-4xl">
            {t("title")}<span className="text-emerald-400">.</span>
          </h2>
          <p className="mt-4 max-w-2xl text-zinc-400">{t("description")}</p>
        </div>
        <div className="space-y-5">
          {jobs.map((job) => (
            <article key={job.key} className="rounded-xl border border-white/10 bg-zinc-900/50 p-6 transition-colors hover:border-emerald-500/40 sm:p-8">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h3 className="text-xl font-semibold text-white">{job.company}</h3>
                  <p className="mt-1 text-sm font-medium text-emerald-400">{t(`${job.key}.role`)}</p>
                </div>
                <span className="text-sm text-zinc-500">{job.dates}</span>
              </div>
              <p className="mt-5 leading-7 text-zinc-400">{t(`${job.key}.description`)}</p>
              <ul className="mt-4 list-inside list-disc space-y-2 text-sm leading-6 text-zinc-300">
                {([0, 1, 2] as const).filter((i) => t.has(`${job.key}.highlights.${i}`)).map((i) => (
                  <li key={i}>{t(`${job.key}.highlights.${i}`)}</li>
                ))}
              </ul>
              <div className="mt-6 flex flex-wrap gap-2">
                {job.stack.map((item) => (
                  <span key={item} className="rounded-md border border-white/10 bg-white/5 px-3 py-1 text-xs text-zinc-300">{item}</span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
