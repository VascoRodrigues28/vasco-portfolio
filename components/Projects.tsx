import { existsSync } from "node:fs";
import { join } from "node:path";
import { ArrowUpRight } from "lucide-react";
import { useTranslations } from "next-intl";
import { FaGithub } from "react-icons/fa";
import ProjectGallery from "./ProjectGallery";

const projects = [
  {
    id: "taskflow",
    name: "TaskFlow",
    github: "https://github.com/VascoRodrigues28/TaskFlow",
    screenshots: ["dashboard", "kanban", "projects", "task-details", "create-task", "login"],
    technologies: [
      "Next.js", "React", "TypeScript", "Tailwind CSS", "Python", "FastAPI",
      "PostgreSQL", "SQLAlchemy", "Alembic", "Pydantic", "pg8000", "REST API", "JWT",
    ],
  },
];

export default function Projects() {
  const t = useTranslations("Projects");

  return (
    <section id="projects" aria-labelledby="projects-title" tabIndex={-1} className="px-6 py-24">
      <div className="mx-auto max-w-5xl">
        <div className="mb-14">
          <span className="text-sm font-medium text-emerald-400">03. {t("subtitle")}</span>
          <h2 id="projects-title" className="mt-3 text-3xl font-bold sm:text-4xl">
            {t("title")}<span className="text-emerald-400">.</span>
          </h2>
        </div>

        <div className="space-y-6">
          {projects.map((project) => {
            const images = project.screenshots.flatMap((name) => {
              const file = join("projects", project.id, `${name}.png`);
              if (!existsSync(join(process.cwd(), "public", file))) return [];

              return [{
                src: `/projects/${project.id}/${name}.png`,
                label: t(`${project.id}.images.${name}`),
              }];
            });

            return (
              <article
                key={project.id}
                aria-labelledby={`${project.id}-title`}
                className="overflow-hidden rounded-xl border border-white/10 bg-zinc-900/50 transition-colors hover:border-emerald-500/40"
              >
                <div className="p-6 sm:p-8">
                  <p className="text-sm font-medium text-emerald-400">{t(`${project.id}.category`)}</p>
                  <h3 id={`${project.id}-title`} className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
                    {project.name}
                  </h3>
                  <p className="mt-4 max-w-2xl leading-7 text-zinc-300">{t(`${project.id}.description`)}</p>
                </div>

                {images.length > 0 && <ProjectGallery project={project.name} images={images} />}

                <div className="border-t border-white/10 p-6 sm:p-8">
                  <h4 className="font-semibold">{t("features")}</h4>
                  <ul className="mt-4 grid list-disc gap-x-10 gap-y-2 pl-5 text-sm leading-6 text-zinc-300 marker:text-emerald-400 md:grid-cols-2">
                    {(t.raw(`${project.id}.features`) as string[]).map((feature) => <li key={feature}>{feature}</li>)}
                  </ul>

                  <h4 className="mt-8 font-semibold">{t("technologies")}</h4>
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {project.technologies.map((technology) => (
                      <li key={technology} className="rounded-md border border-white/10 bg-white/5 px-3 py-1 text-xs text-zinc-300">
                        {technology}
                      </li>
                    ))}
                  </ul>

                  <a
                    href={project.github}
                    className="mt-8 inline-flex min-h-11 items-center gap-2 rounded-lg bg-emerald-500 px-4 py-2 text-sm font-semibold text-black transition-colors hover:bg-emerald-400 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-400"
                  >
                    <FaGithub aria-hidden="true" />
                    {t("github")}
                    <ArrowUpRight size={16} aria-hidden="true" />
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
