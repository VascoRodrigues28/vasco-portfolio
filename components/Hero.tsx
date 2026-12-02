import Image from "next/image";
import type { CSSProperties } from "react";
import { ArrowDown, ArrowUpRight, Factory, Globe, Layers } from "lucide-react";
import { useTranslations } from "next-intl";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { SiFastapi, SiNextdotjs, SiPostgresql } from "react-icons/si";
import { AnimatedHeadline, accent } from "@/lib/rich";
import { person } from "@/lib/site";
import { technologies, techStyle } from "@/lib/tech";
import kanban from "../public/projects/taskflow/kanban.png";

const step = (i: number) => ({ "--i": i }) as CSSProperties;

const journey = [
  { key: "industry", year: "2023", icon: Factory },
  { key: "web", year: "2024", icon: Globe },
  { key: "fullstack", year: "2026", icon: Layers },
] as const;

const techCount = Math.floor(technologies.length / 10) * 10;
const stats = [
  { key: "internships", value: 3, from: 0, suffix: "" },
  { key: "technologies", value: techCount, from: 0, suffix: "+" },
  { key: "since", value: 2023, from: 2000, suffix: "" },
] as const;

const marquee = technologies.filter((tech) => tech.usedIn?.length || ["JavaScript", "HTML5", "Git", "MongoDB", "Node.js"].includes(tech.name));

export default function Hero() {
  const t = useTranslations("Hero");
  const common = useTranslations("Common");

  return (
    <section id="about" aria-labelledby="about-title" className="hero">
      <div className="hero-backdrop" aria-hidden="true">
        <div className="hero-mesh"><i /><i /><i /></div>
        <div className="hero-grid" />
      </div>

      <div className="site-shell hero-layout">
        <div className="hero-content">
          <p className="availability enter" style={step(0)}>
            <span className="availability-dot" aria-hidden="true" />
            {t("available")}
          </p>
          <p className="hero-eyebrow enter" style={step(1)}>
            <span>Vasco Rodrigues</span>
            <span className="hero-eyebrow-sep" aria-hidden="true" />
            <span>{t("role")}</span>
          </p>
          <h1 id="about-title" className="hero-title">
            <AnimatedHeadline message={t.raw("headline") as string} />
          </h1>
          <p className="hero-description enter" style={step(4)}>{t("description")}</p>
          <div className="hero-actions enter" style={step(5)}>
            <a href="#projects" className="button button-primary" data-magnetic>
              {t("projects")}
              <ArrowDown size={17} aria-hidden="true" />
            </a>
            <a href="#contact" className="button button-secondary" data-magnetic>{t("contact")}</a>
          </div>
          <ul className="hero-socials enter" style={step(6)}>
            <li>
              <a href={person.github} className="social-link" rel="me noopener" target="_blank">
                <FaGithub aria-hidden="true" /> GitHub
                <span className="sr-only"> {common("newTab")}</span>
              </a>
            </li>
            <li>
              <a href={person.linkedin} className="social-link" rel="me noopener" target="_blank">
                <FaLinkedin aria-hidden="true" /> LinkedIn
                <span className="sr-only"> {common("newTab")}</span>
              </a>
            </li>
          </ul>
        </div>

        <div className="hero-visual enter" style={step(3)} data-tilt>
          <a href="#projects" className="preview-window glow-border">
            <span className="window-bar" aria-hidden="true">
              <span className="window-dots"><i /><i /><i /></span>
              <span className="window-title">TaskFlow — Kanban</span>
            </span>
            <span className="preview-crop">
              <Image
                src={kanban}
                alt=""
                preload
                placeholder="blur"
                sizes="(min-width: 1200px) 1150px, (min-width: 960px) 96vw, 170vw"
                className="preview-image"
              />
              <span className="preview-shine" aria-hidden="true" />
            </span>
            <span className="preview-caption">
              <span>
                <span className="mono-label">{t("featured")}</span>
                <span className="preview-name">TaskFlow</span>
              </span>
              <span className="preview-cta">
                {t("caseStudy")}
                <ArrowUpRight size={16} aria-hidden="true" />
              </span>
            </span>
          </a>
          <ul className="floating-chips" aria-hidden="true">
            <li className="chip chip-1"><SiNextdotjs /> Next.js</li>
            <li className="chip chip-2"><SiFastapi /> FastAPI</li>
            <li className="chip chip-3"><SiPostgresql /> PostgreSQL</li>
          </ul>
        </div>
      </div>

      <div className="marquee enter" style={step(7)}>
        <p className="sr-only">{t("marquee")}</p>
        <div className="marquee-track">
          {[0, 1].map((copy) => (
            <ul key={copy} className="marquee-list" aria-hidden={copy === 1 || undefined}>
              {marquee.map((tech) => {
                const Icon = tech.icon;
                return (
                  <li key={tech.name} className="marquee-item" style={techStyle(tech)}>
                    <Icon size={20} style={tech.color ? { color: tech.color } : undefined} aria-hidden="true" />
                    {tech.name}
                  </li>
                );
              })}
            </ul>
          ))}
        </div>
      </div>

      <div className="site-shell about-grid">
        <div className="about-story card" data-spotlight data-reveal>
          <p className="section-kicker">
            <span className="section-index" aria-hidden="true">00</span>
            {t("aboutKicker")}
          </p>
          <h2 className="about-lead">{t.rich("aboutLead", { accent })}</h2>
          <p className="about-text">{t("aboutText")}</p>

          <ol className="journey">
            {journey.map(({ key, year, icon: Icon }, index) => (
              <li key={key} className="journey-step" style={step(index)}>
                <span className="journey-icon"><Icon size={16} aria-hidden="true" /></span>
                <span className="journey-year mono">{year}</span>
                <span className="journey-title">{t(`journey.${key}.title`)}</span>
                <span className="journey-detail">{t(`journey.${key}.detail`)}</span>
              </li>
            ))}
          </ol>
        </div>

        <ul className="about-stats">
          {stats.map(({ key, value, from, suffix }, index) => (
            <li
              key={key}
              className="stat card"
              data-spotlight
              data-reveal
              style={{ "--d": index + 1, "--to": value, "--from": from } as CSSProperties}
            >
              <span className="stat-value" aria-hidden="true" data-suffix={suffix} />
              <span className="sr-only">{value}{suffix}</span>
              <span className="stat-label">{t(`stats.${key}`)}</span>
            </li>
          ))}
          <li className="stat stat-education card" data-spotlight data-reveal style={{ "--d": 4 } as CSSProperties}>
            <span className="mono-label">{t("educationFact")}</span>
            <span className="stat-education-title">{t("education")}</span>
          </li>
        </ul>
      </div>
    </section>
  );
}
