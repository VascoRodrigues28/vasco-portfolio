"use client";

import { MotionConfig, motion } from "motion/react";
import { useTranslations } from "next-intl";
import { useRef, useState, type CSSProperties, type KeyboardEvent } from "react";
import { TechTag } from "@/lib/tech";

export type Job = {
  key: "fashable" | "otimaIdeia" | "novibelo";
  company: string;
  stack: string[];
};

export default function ExperienceTabs({ jobs }: { jobs: Job[] }) {
  const t = useTranslations("Experience");
  const [selected, setSelected] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  function select(index: number) {
    const next = (index + jobs.length) % jobs.length;
    setSelected(next);
    tabs.current[next]?.focus();
  }

  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    const keys: Record<string, number> = {
      ArrowDown: selected + 1,
      ArrowRight: selected + 1,
      ArrowUp: selected - 1,
      ArrowLeft: selected - 1,
      Home: 0,
      End: jobs.length - 1,
    };
    if (!(event.key in keys)) return;
    event.preventDefault();
    select(keys[event.key]);
  }

  return (
    <MotionConfig reducedMotion="user">
      <div className="xp">
        <div className="xp-tabs" role="tablist" aria-label={t("tabsLabel")} onKeyDown={onKeyDown}>
          {jobs.map((job, index) => {
            const isSelected = index === selected;

            return (
              <button
                key={job.key}
                ref={(element) => {
                  tabs.current[index] = element;
                }}
                type="button"
                role="tab"
                id={`xp-tab-${job.key}`}
                aria-selected={isSelected}
                aria-controls={`xp-panel-${job.key}`}
                tabIndex={isSelected ? 0 : -1}
                className="xp-tab"
                onClick={() => setSelected(index)}
              >
                {isSelected && (
                  <motion.span
                    layoutId="xp-indicator"
                    className="xp-indicator"
                    aria-hidden="true"
                    transition={{ type: "spring", stiffness: 500, damping: 40 }}
                  />
                )}
                <span className="xp-tab-index mono" aria-hidden="true">0{index + 1}</span>
                <span className="xp-tab-company">{job.company}</span>
                <span className="xp-tab-date mono">{t(`${job.key}.dates`)}</span>
              </button>
            );
          })}
        </div>

        <div className="xp-stage card glow-border" data-spotlight>
          {jobs.map((job, index) => {
            const highlights = ([0, 1, 2] as const).filter((i) => t.has(`${job.key}.highlights.${i}`));

            return (
              <div
                key={job.key}
                role="tabpanel"
                id={`xp-panel-${job.key}`}
                aria-labelledby={`xp-tab-${job.key}`}
                hidden={index !== selected}
                tabIndex={0}
                className="xp-panel"
              >
                <header className="xp-header stagger" style={{ "--s": 0 } as CSSProperties}>
                  <div>
                    <h3 className="xp-role">
                      {t(`${job.key}.role`)} <span className="xp-at">@ {job.company}</span>
                    </h3>
                    <p className="xp-date mono">{t(`${job.key}.dates`)}</p>
                  </div>
                  <span className="xp-badge">{t("internship")}</span>
                </header>
                <p className="xp-description stagger" style={{ "--s": 1 } as CSSProperties}>
                  {t(`${job.key}.description`)}
                </p>
                {highlights.length > 0 && (
                  <ul className="xp-highlights">
                    {highlights.map((i) => (
                      <li key={i} className="stagger" style={{ "--s": i + 2 } as CSSProperties}>
                        {t(`${job.key}.highlights.${i}`)}
                      </li>
                    ))}
                  </ul>
                )}
                <ul className="tag-list stagger" style={{ "--s": highlights.length + 2 } as CSSProperties}>
                  {job.stack.map((item) => (
                    <TechTag key={item} name={item} label={item === "AI" ? t("otimaIdeia.ai") : undefined} />
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </MotionConfig>
  );
}
