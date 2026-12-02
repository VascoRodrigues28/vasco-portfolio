import { ArrowUp } from "lucide-react";
import { useTranslations } from "next-intl";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { person } from "@/lib/site";

export default function Footer() {
  const t = useTranslations("Footer");
  const common = useTranslations("Common");
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="site-shell footer-layout">
        <div className="footer-brand">
          <a href="#about" className="brand-link">
            <span className="brand-mark" aria-hidden="true">VR</span>
            Vasco Rodrigues
          </a>
          <p>© {year} · {t("built")}</p>
        </div>
        <ul className="footer-links">
          <li>
            <a href={person.github} className="social-link" target="_blank" rel="me noopener">
              <FaGithub size={18} aria-hidden="true" />
              <span className="sr-only">GitHub {common("newTab")}</span>
            </a>
          </li>
          <li>
            <a href={person.linkedin} className="social-link" target="_blank" rel="me noopener">
              <FaLinkedin size={18} aria-hidden="true" />
              <span className="sr-only">LinkedIn {common("newTab")}</span>
            </a>
          </li>
          <li>
            <a href="#about" className="back-to-top">
              {t("backToTop")}
              <ArrowUp size={15} aria-hidden="true" />
            </a>
          </li>
        </ul>
      </div>
    </footer>
  );
}
