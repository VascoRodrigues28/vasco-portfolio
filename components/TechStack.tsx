import { useTranslations } from "next-intl";
import { accent } from "@/lib/rich";
import SectionHeading from "./SectionHeading";
import TechExplorer from "./TechExplorer";

export default function TechStack() {
  const t = useTranslations("TechStack");

  return (
    <section id="stack" aria-labelledby="stack-title" className="page-section">
      <div className="site-shell">
        <SectionHeading
          id="stack-title"
          index="01"
          kicker={t("subtitle")}
          title={t.rich("title", { accent })}
          description={t("description")}
        />
        <div data-reveal>
          <TechExplorer />
        </div>
      </div>
    </section>
  );
}
