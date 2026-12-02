"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { useTranslations } from "next-intl";
import { useState, type CSSProperties, type ReactNode } from "react";
import styles from "./ProjectCarousel.module.css";

export default function ProjectCarousel({ names, children }: { names: string[]; children: ReactNode[] }) {
  const t = useTranslations("Projects.carousel");
  const [step, setStep] = useState(0);
  const total = names.length;

  if (total < 2) return children;

  const index = ((step % total) + total) % total;
  const angle = 360 / total;
  const radius = 50 / Math.tan(Math.PI / Math.max(total, 3));

  return (
    <div>
      <div className="mb-5 flex items-center justify-center gap-4">
        <button type="button" className="icon-button" aria-label={t("previous")} onClick={() => setStep((value) => value - 1)}>
          <ChevronLeft size={20} aria-hidden="true" />
        </button>
        <p role="status" className="text-center text-sm text-muted">
          {t("position", { current: index + 1, total, project: names[index] })}
        </p>
        <button type="button" className="icon-button" aria-label={t("next")} onClick={() => setStep((value) => value + 1)}>
          <ChevronRight size={20} aria-hidden="true" />
        </button>
      </div>
      <div className={styles.viewport} style={{ "--radius-factor": radius, "--rotation": `${-step * angle}deg` } as CSSProperties}>
        <div className={styles.ring}>
          {children.map((card, position) => (
            <div
              key={position}
              className={styles.slide}
              data-active={index === position}
              inert={index !== position}
              style={{ "--angle": `${position * angle}deg` } as CSSProperties}
            >
              {card}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
