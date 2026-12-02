import { ArrowUpRight } from "lucide-react";
import { useTranslations } from "next-intl";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { accent } from "@/lib/rich";
import { person } from "@/lib/site";

export default function Contact() {
  const t = useTranslations("Contact");
  const common = useTranslations("Common");

  return (
    <section id="contact" aria-labelledby="contact-title" className="page-section contact-section">
      <div className="site-shell">
        <div className="contact-panel" data-reveal>
          <div className="contact-backdrop" aria-hidden="true">
            <div className="hero-mesh"><i /><i /><i /></div>
          </div>
          <p className="section-kicker">
            <span className="section-index" aria-hidden="true">04</span>
            {t("kicker")}
          </p>
          <h2 id="contact-title" className="contact-title">{t.rich("title", { accent })}</h2>
          <p className="contact-description">{t("description")}</p>
          <div className="contact-actions">
            <a href={person.linkedin} className="button button-light button-lg" target="_blank" rel="me noopener" data-magnetic>
              <FaLinkedin aria-hidden="true" />
              {t("linkedin")}
              <ArrowUpRight size={18} aria-hidden="true" />
              <span className="sr-only"> {common("newTab")}</span>
            </a>
            <a href={person.github} className="button button-ghost button-lg" target="_blank" rel="me noopener" data-magnetic>
              <FaGithub aria-hidden="true" />
              {t("github")}
              <span className="sr-only"> {common("newTab")}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
