import { useTranslations } from "next-intl";

import type { IconType } from "react-icons";
import {
  SiJavascript,
  SiTypescript,
  SiPython,
  SiKotlin,
  SiSwift,
  SiLua,
  SiReact,
  SiNextdotjs,
  SiTailwindcss,
  SiHtml5,
  SiCss,
  SiJetpackcompose,
  SiFastapi,
  SiNodedotjs,
  SiExpress,
  SiMongodb,
  SiPostgresql,
  SiSqlalchemy,
  SiGit,
  SiWordpress,
  SiStripe,
} from "react-icons/si";

import {
  FaApple,
  FaDatabase,
  FaCloud,
  FaCode,
  FaServer,
  FaTools,
  FaMicrosoft,
  FaProjectDiagram,
  FaCubes,
  FaRobot,
} from "react-icons/fa";

type Technology = {
  name: string;
  icon: IconType;
  color: string;
};

type TechnologyGroup = {
  category: string;
  icon: IconType;
  items: Technology[];
};

const technologies: TechnologyGroup[] = [
  {
    category: "languages",
    icon: FaCode,
    items: [
      { name: "JavaScript", icon: SiJavascript, color: "#F7DF1E" },
      { name: "TypeScript", icon: SiTypescript, color: "#3178C6" },
      { name: "Python", icon: SiPython, color: "#3776AB" },
      { name: "Kotlin", icon: SiKotlin, color: "#A97BFF" },
      { name: "Swift", icon: SiSwift, color: "#F05138" },
      { name: "Lua", icon: SiLua, color: "#7777C8" },
    ],
  },
  {
    category: "frontend",
    icon: FaCode,
    items: [
      { name: "React", icon: SiReact, color: "#61DAFB" },
      { name: "Next.js", icon: SiNextdotjs, color: "#FFFFFF" },
      { name: "Tailwind CSS", icon: SiTailwindcss, color: "#06B6D4" },
      { name: "HTML5", icon: SiHtml5, color: "#E34F26" },
      { name: "CSS3", icon: SiCss, color: "#1572B6" },
      { name: "Jetpack Compose", icon: SiJetpackcompose, color: "#4285F4" },
      { name: "UIKit", icon: FaApple, color: "#FFFFFF" },
    ],
  },
  {
    category: "backend",
    icon: FaServer,
    items: [
      { name: "FastAPI", icon: SiFastapi, color: "#009688" },
      { name: "Node.js", icon: SiNodedotjs, color: "#5FA04E" },
      { name: "Express", icon: SiExpress, color: "#FFFFFF" },
      { name: "REST APIs", icon: FaServer, color: "#10B981" },
      { name: "Pydantic", icon: FaCubes, color: "#E92063" },
      { name: "SQLAlchemy", icon: SiSqlalchemy, color: "#D71F00" },
      { name: "Alembic", icon: FaDatabase, color: "#A78BFA" },
    ],
  },
  {
    category: "databases",
    icon: FaDatabase,
    items: [
      { name: "MongoDB", icon: SiMongodb, color: "#47A248" },
      { name: "PostgreSQL", icon: SiPostgresql, color: "#6998C3" },
      { name: "Azure Cosmos DB", icon: FaDatabase, color: "#0078D4" },
    ],
  },
  {
    category: "cloud",
    icon: FaCloud,
    items: [
      { name: "Microsoft Azure", icon: FaMicrosoft, color: "#0078D4" },
      { name: "Azure OpenAI", icon: FaRobot, color: "#10A37F" },
      { name: "Azure Blob Storage", icon: FaCloud, color: "#0078D4" },
      { name: "Stripe", icon: SiStripe, color: "#635BFF" },
    ],
  },
  {
    category: "tools",
    icon: FaTools,
    items: [
      { name: "Git", icon: SiGit, color: "#F05032" },
      { name: "Scrum", icon: FaProjectDiagram, color: "#10B981" },
      { name: "MVVM", icon: FaCubes, color: "#A78BFA" },
      { name: "SolidWorks", icon: FaTools, color: "#EF4444" },
      { name: "WordPress", icon: SiWordpress, color: "#21759B" },
    ],
  },
];

export default function TechStack() {
  const t = useTranslations("TechStack");
  return (
    <section id="stack" className="px-6 py-24">
      <div className="mx-auto max-w-5xl">

        <div className="mb-14">
          <span className="text-sm font-medium text-emerald-400">
            01. {t("subtitle")}
          </span>

          <h2 className="mt-3 text-3xl font-bold text-white sm:text-4xl">
            {t("title")}
            <span className="text-emerald-400">.</span>
          </h2>

          <p className="mt-4 max-w-2xl text-zinc-400">
            {t("description")}
          </p>
        </div>

        <div className="space-y-12">
          {technologies.map((group) => {
            const CategoryIcon = group.icon;

            return (
              <div key={group.category}>

                <div className="mb-5 flex items-center gap-3">
                  <CategoryIcon
                    size={18}
                    className="text-emerald-400"
                  />

                  <h3 className="text-lg font-semibold text-white">
                    {t(`groups.${group.category}`)}
                  </h3>

                  <div className="ml-3 h-px flex-1 bg-white/10" />
                </div>

                <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">

                  {group.items.map((tech) => {
                    const Icon = tech.icon;

                    return (
                      <div
                        key={tech.name}
                        className="group flex items-center gap-3 rounded-xl border border-white/10 bg-zinc-900/50 p-4 transition-all duration-300 hover:-translate-y-1 hover:border-emerald-500/40 hover:bg-zinc-900 hover:shadow-lg hover:shadow-emerald-500/5"
                      >
                        <Icon
                          size={26}
                          style={{ color: tech.color }}
                          className="shrink-0 transition-transform duration-300 group-hover:scale-110"
                        />

                        <span className="text-sm font-medium text-zinc-300 transition-colors group-hover:text-white">
                          {tech.name}
                        </span>
                      </div>
                    );
                  })}

                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
