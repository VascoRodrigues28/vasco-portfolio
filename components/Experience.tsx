import { useTranslations } from "next-intl";
import { accent } from "@/lib/rich";
import ExperienceTabs, { type Job } from "./ExperienceTabs";
import SectionHeading from "./SectionHeading";

const jobs: Job[] = [
  { key: "fashable", company: "Fashable", stack: ["Next.js", "React", "TypeScript", "FastAPI", "Microsoft Azure"] },
  { key: "otimaIdeia", company: "Ótima Ideia", stack: ["WordPress", "AI"] },
  { key: "novibelo", company: "Novibelo", stack: ["CNC", "SolidWorks"] },
];

export default function Experience() {
  const t = useTranslations("Experience");

  return (
    <section id="experience" aria-labelledby="experience-title" className="page-section">
      <div className="site-shell">
        <SectionHeading
          id="experience-title"
          index="02"
          kicker={t("subtitle")}
          title={t.rich("title", { accent })}
          description={t("description")}
        />
        <div data-reveal>
          <ExperienceTabs jobs={jobs} />
        </div>
      </div>
    </section>
  );
}
