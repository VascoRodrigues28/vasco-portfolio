import { existsSync } from "node:fs";
import { join } from "node:path";
import type { CSSProperties } from "react";
import { Check, Database, Lightbulb, PanelsTopLeft, Server } from "lucide-react";
import { useTranslations } from "next-intl";
import { FaGithub } from "react-icons/fa";
import { accent } from "@/lib/rich";
import { TechTag } from "@/lib/tech";
import ProjectCarousel from "./ProjectCarousel";
import ProjectGallery from "./ProjectGallery";
import SectionHeading from "./SectionHeading";

const projects = [
  {
    id: "taskflow",
    name: "TaskFlow",
    github: "https://github.com/VascoRodrigues28/TaskFlow",
    stack: "Next.js · FastAPI · PostgreSQL",
    screenshots: ["dashboard", "kanban", "projects", "task-details", "create-task", "login"],
    architecture: [
      { key: "frontend", technology: "Next.js · TypeScript", icon: PanelsTopLeft },
      { key: "api", technology: "FastAPI · Pydantic", icon: Server },
      { key: "data", technology: "PostgreSQL · SQLAlchemy", icon: Database },
    ],
    technologies: [
      "Next.js", "React", "TypeScript", "Tailwind CSS", "Python", "FastAPI",
      "PostgreSQL", "SQLAlchemy", "Alembic", "Pydantic", "pg8000", "REST APIs", "JWT",
    ],
  },
];

export default function Projects() {
  const t = useTranslations("Projects");
  const common = useTranslations("Common");

  return (
    <section id="projects" aria-labelledby="projects-title" className="page-section">
      <div className="site-shell">
        <SectionHeading
          id="projects-title"
          index="03"
          kicker={t("subtitle")}
          title={t.rich("title", { accent })}
          description={t("sectionDescription")}
        />

        <div data-reveal>
          <ProjectCarousel names={projects.map((project) => project.name)}>
            {projects.map((project) => {
              const images = project.screenshots.flatMap((name) => {
                const file = join("projects", project.id, `${name}.png`);
                if (!existsSync(join(process.cwd(), "public", file))) return [];

                return [{ src: `/projects/${project.id}/${name}.png`, label: t(`${project.id}.images.${name}`) }];
              });
              const features = t.raw(`${project.id}.features`) as string[];

              return (
                <article key={project.id} aria-labelledby={`${project.id}-title`} className="case-study card glow-border">
                  <div className="case-main">
                    <div className="case-intro">
                      <p className="mono-label case-category">{t(`${project.id}.category`)}</p>
                      <h3 id={`${project.id}-title`} className="case-title">{project.name}</h3>
                      <p className="case-pitch">{t(`${project.id}.pitch`)}</p>
                      <p className="case-description">{t(`${project.id}.description`)}</p>
                      <dl className="case-meta">
                        <div>
                          <dt>{t("role")}</dt>
                          <dd>{t(`${project.id}.role`)}</dd>
                        </div>
                        <div>
                          <dt>Stack</dt>
                          <dd>{project.stack}</dd>
                        </div>
                      </dl>
                      <a href={project.github} className="button button-primary" target="_blank" rel="noopener" data-magnetic>
                        <FaGithub aria-hidden="true" /> {t("github")}
                        <span className="sr-only"> {common("newTab")}</span>
                      </a>
                    </div>
                    {images.length > 0 && (
                      <div className="case-gallery">
                        <ProjectGallery project={project.name} images={images} />
                      </div>
                    )}
                  </div>

                  <div className="case-section case-architecture">
                    <h4 className="case-heading">{t("architectureTitle", { project: project.name })}</h4>
                    <ol className="flow">
                      {project.architecture.map(({ key, technology, icon: Icon }, index) => (
                        <li key={key} className="flow-step" data-spotlight data-reveal style={{ "--d": index } as CSSProperties}>
                          {index > 0 && (
                            <span className="flow-link" aria-hidden="true">
                              <i />
                            </span>
                          )}
                          <div className="flow-step-top">
                            <span className="flow-icon"><Icon size={18} aria-hidden="true" /></span>
                            <span className="mono flow-index" aria-hidden="true">0{index + 1}</span>
                          </div>
                          <h5>{t(`${project.id}.architecture.${key}.title`)}</h5>
                          <p className="flow-tech">{technology}</p>
                          <p>{t(`${project.id}.architecture.${key}.description`)}</p>
                        </li>
                      ))}
                    </ol>
                    <aside className="decision" aria-labelledby={`${project.id}-decision`} data-reveal>
                      <span className="decision-icon"><Lightbulb size={18} aria-hidden="true" /></span>
                      <div>
                        <h5 id={`${project.id}-decision`}>{t(`${project.id}.decision.title`)}</h5>
                        <p>{t(`${project.id}.decision.description`)}</p>
                      </div>
                    </aside>
                  </div>

                  <div className="case-section case-split">
                    <div>
                      <h4 className="case-heading">{t("features")}</h4>
                      <ul className="feature-list">
                        {features.map((feature, index) => (
                          <li key={feature} data-reveal style={{ "--d": index % 2 } as CSSProperties}>
                            <span className="feature-check"><Check size={13} aria-hidden="true" /></span>
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h4 className="case-heading">{t("technologies")}</h4>
                      <ul className="tag-list">
                        {project.technologies.map((technology) => (
                          <TechTag key={technology} name={technology} />
                        ))}
                      </ul>
                    </div>
                  </div>
                </article>
              );
            })}
          </ProjectCarousel>
        </div>
      </div>
    </section>
  );
}
