"use client";

import { ArrowUpRight } from "lucide-react";
import { AnimatePresence, MotionConfig, motion } from "motion/react";
import { useTranslations } from "next-intl";
import { useState } from "react";
import type { IconType } from "react-icons";
import { FaStar } from "react-icons/fa";
import { categories, categoryIcons, placeAnchors, technologies, techStyle, type Category, type Technology } from "@/lib/tech";

type Filter = "all" | "applied" | Category;

const spring = { type: "spring", stiffness: 520, damping: 40, mass: 0.8 } as const;

function matches(filter: Filter, tech: Technology) {
  if (filter === "all") return true;
  if (filter === "applied") return Boolean(tech.usedIn?.length);
  return tech.category === filter;
}

export default function TechExplorer() {
  const t = useTranslations("TechStack");
  const places = useTranslations("Places");
  const [filter, setFilter] = useState<Filter>("all");
  const [activeName, setActiveName] = useState("Next.js");

  const visible = technologies.filter((tech) => matches(filter, tech));
  const active = visible.find((tech) => tech.name === activeName) ?? visible[0];
  const ActiveIcon = active.icon;

  const filters: { id: Filter; label: string; icon?: IconType }[] = [
    { id: "all", label: t("filters.all") },
    { id: "applied", label: t("filters.applied"), icon: FaStar },
    ...categories.map((category) => ({ id: category, label: t(`groups.${category}`), icon: categoryIcons[category] })),
  ];

  return (
    <MotionConfig reducedMotion="user" transition={spring}>
      <div className="explorer">
        <div className="explorer-filters" role="group" aria-label={t("filterLabel")}>
          {filters.map(({ id, label, icon: Icon }) => {
            const selected = filter === id;
            const count = technologies.filter((tech) => matches(id, tech)).length;

            return (
              <button key={id} type="button" className="filter-chip" aria-pressed={selected} onClick={() => setFilter(id)}>
                {selected && <motion.span layoutId="filter-pill" className="filter-pill" aria-hidden="true" />}
                {Icon && <Icon size={13} aria-hidden="true" />}
                <span>{label}</span>
                <span className="filter-count mono" aria-hidden="true">{count}</span>
              </button>
            );
          })}
        </div>

        <div className="explorer-body">
          <aside className="tech-detail card glow-border" aria-live="polite" style={techStyle(active)}>
            <div className="tech-detail-glow" aria-hidden="true" />
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={active.name}
                className="tech-detail-inner"
                initial={{ opacity: 0, y: 10, filter: "blur(6px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, y: -10, filter: "blur(6px)" }}
                transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
              >
                <div className="tech-detail-head">
                  <span className="tech-detail-icon">
                    <ActiveIcon size={30} style={active.color ? { color: active.color } : undefined} aria-hidden="true" />
                  </span>
                  <div>
                    <p className="mono-label">{t(`groups.${active.category}`)}</p>
                    <h3 className="tech-detail-name">{active.name}</h3>
                  </div>
                </div>

                <p className="tech-detail-label">{t("usedIn")}</p>
                {active.usedIn?.length ? (
                  <ul className="place-list">
                    {active.usedIn.map((place, index) => (
                      <motion.li
                        key={place}
                        initial={{ opacity: 0, x: -8 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.06 * index + 0.05, duration: 0.3 }}
                      >
                        <a href={placeAnchors[place]} className="place-link">
                          <span className="place-kind mono">{places(`${place}.kind`)}</span>
                          <span className="place-name">{places(`${place}.name`)}</span>
                          <ArrowUpRight size={15} aria-hidden="true" />
                        </a>
                      </motion.li>
                    ))}
                  </ul>
                ) : (
                  <p className="tech-detail-muted">{t("learned")}</p>
                )}
              </motion.div>
            </AnimatePresence>
            <p className="tech-hint">
              <span className="applied-dot" aria-hidden="true" />
              {t("hint")}
            </p>
          </aside>

          <motion.ul className="tech-grid" layout>
            <AnimatePresence mode="popLayout" initial={false}>
              {visible.map((tech) => {
                const Icon = tech.icon;
                const isActive = tech.name === active.name;

                return (
                  <motion.li
                    key={tech.name}
                    layout
                    initial={{ opacity: 0, scale: 0.85 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.85 }}
                  >
                    <button
                      type="button"
                      className="tech-tile"
                      style={techStyle(tech)}
                      aria-pressed={isActive}
                      onClick={() => setActiveName(tech.name)}
                      onMouseEnter={() => setActiveName(tech.name)}
                      onFocus={() => setActiveName(tech.name)}
                    >
                      <span className="tech-tile-icon">
                        <Icon size={22} style={tech.color ? { color: tech.color } : undefined} aria-hidden="true" />
                      </span>
                      <span className="tech-tile-name">{tech.name}</span>
                      {tech.usedIn?.length ? <span className="applied-dot" aria-hidden="true" /> : null}
                    </button>
                  </motion.li>
                );
              })}
            </AnimatePresence>
          </motion.ul>
        </div>
      </div>
    </MotionConfig>
  );
}
