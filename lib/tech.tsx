import type { CSSProperties } from "react";
import type { IconType } from "react-icons";
import {
  SiCss,
  SiExpress,
  SiFastapi,
  SiGit,
  SiHtml5,
  SiJavascript,
  SiJetpackcompose,
  SiKotlin,
  SiLua,
  SiMongodb,
  SiNextdotjs,
  SiNodedotjs,
  SiPostgresql,
  SiPydantic,
  SiPython,
  SiReact,
  SiSqlalchemy,
  SiStripe,
  SiSwift,
  SiTailwindcss,
  SiTypescript,
  SiWordpress,
} from "react-icons/si";
import {
  FaApple,
  FaCloud,
  FaCode,
  FaCubes,
  FaDatabase,
  FaMicrosoft,
  FaMobileAlt,
  FaProjectDiagram,
  FaRobot,
  FaServer,
  FaTools,
} from "react-icons/fa";

/**
 * Single source of truth for every technology shown on the site, so the
 * marquee, stack explorer, experience and projects share names, icons and colours.
 */

export const categories = ["languages", "frontend", "backend", "databases", "cloud", "tools"] as const;
export type Category = (typeof categories)[number];

export const categoryIcons: Record<Category, IconType> = {
  languages: FaCode,
  frontend: FaMobileAlt,
  backend: FaServer,
  databases: FaDatabase,
  cloud: FaCloud,
  tools: FaTools,
};

/** Places a technology was used — keys of `Places` in the message files. */
export type Place = "taskflow" | "fashable" | "otimaIdeia" | "novibelo";

export const placeAnchors: Record<Place, string> = {
  taskflow: "#projects",
  fashable: "#experience",
  otimaIdeia: "#experience",
  novibelo: "#experience",
};

export type Technology = {
  name: string;
  icon: IconType;
  /** Brand colour; omitted for near-black marks so they follow the text colour. */
  color?: string;
  category: Category;
  usedIn?: Place[];
};

export const technologies: Technology[] = [
  { name: "TypeScript", icon: SiTypescript, color: "#3178C6", category: "languages", usedIn: ["taskflow", "fashable"] },
  { name: "Python", icon: SiPython, color: "#3776AB", category: "languages", usedIn: ["taskflow"] },
  { name: "JavaScript", icon: SiJavascript, color: "#E3B800", category: "languages" },
  { name: "Kotlin", icon: SiKotlin, color: "#A97BFF", category: "languages" },
  { name: "Swift", icon: SiSwift, color: "#F05138", category: "languages" },
  { name: "Lua", icon: SiLua, color: "#7777C8", category: "languages" },

  { name: "Next.js", icon: SiNextdotjs, category: "frontend", usedIn: ["taskflow", "fashable"] },
  { name: "React", icon: SiReact, color: "#38BDF8", category: "frontend", usedIn: ["taskflow", "fashable"] },
  { name: "Tailwind CSS", icon: SiTailwindcss, color: "#06B6D4", category: "frontend", usedIn: ["taskflow"] },
  { name: "HTML5", icon: SiHtml5, color: "#E34F26", category: "frontend" },
  { name: "CSS3", icon: SiCss, color: "#2965F1", category: "frontend" },
  { name: "Jetpack Compose", icon: SiJetpackcompose, color: "#4285F4", category: "frontend" },
  { name: "UIKit", icon: FaApple, category: "frontend" },

  { name: "FastAPI", icon: SiFastapi, color: "#009688", category: "backend", usedIn: ["taskflow", "fashable"] },
  { name: "REST APIs", icon: FaServer, color: "#10B981", category: "backend", usedIn: ["taskflow"] },
  { name: "Pydantic", icon: SiPydantic, color: "#E92063", category: "backend", usedIn: ["taskflow"] },
  { name: "SQLAlchemy", icon: SiSqlalchemy, color: "#D71F00", category: "backend", usedIn: ["taskflow"] },
  { name: "Alembic", icon: FaDatabase, color: "#8B7BD8", category: "backend", usedIn: ["taskflow"] },
  { name: "Node.js", icon: SiNodedotjs, color: "#5FA04E", category: "backend" },
  { name: "Express", icon: SiExpress, category: "backend" },

  { name: "PostgreSQL", icon: SiPostgresql, color: "#4F86C6", category: "databases", usedIn: ["taskflow"] },
  { name: "MongoDB", icon: SiMongodb, color: "#47A248", category: "databases" },
  { name: "Azure Cosmos DB", icon: FaDatabase, color: "#0078D4", category: "databases" },

  { name: "Microsoft Azure", icon: FaMicrosoft, color: "#0078D4", category: "cloud", usedIn: ["fashable"] },
  { name: "Azure OpenAI", icon: FaRobot, color: "#10A37F", category: "cloud" },
  { name: "Azure Blob Storage", icon: FaCloud, color: "#0078D4", category: "cloud" },
  { name: "Stripe", icon: SiStripe, color: "#635BFF", category: "cloud" },

  { name: "Git", icon: SiGit, color: "#F05032", category: "tools" },
  { name: "WordPress", icon: SiWordpress, color: "#21759B", category: "tools", usedIn: ["otimaIdeia"] },
  { name: "SolidWorks", icon: FaTools, color: "#E2231A", category: "tools", usedIn: ["novibelo"] },
  { name: "Scrum", icon: FaProjectDiagram, color: "#10B981", category: "tools" },
  { name: "MVVM", icon: FaCubes, color: "#8B7BD8", category: "tools" },
];

const byName = new Map(technologies.map((tech) => [tech.name.toLowerCase(), tech]));

export function findTech(name: string) {
  return byName.get(name.toLowerCase());
}

/** CSS custom property carrying a technology's brand colour (for glows and tints). */
export function techStyle(tech?: Technology) {
  return { "--tc": tech?.color ?? "var(--brand-1)" } as CSSProperties;
}

/** A pill with the technology's brand icon when it is known. */
export function TechTag({ name, label }: { name: string; label?: string }) {
  const tech = findTech(name);
  const Icon = tech?.icon;

  return (
    <li className="tag tag-icon" style={techStyle(tech)}>
      {Icon && <Icon size={13} style={tech.color ? { color: tech.color } : undefined} aria-hidden="true" />}
      {label ?? name}
    </li>
  );
}
