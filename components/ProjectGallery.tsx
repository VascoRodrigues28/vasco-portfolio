"use client";

import { ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { useId, useRef, useState, type KeyboardEvent, type MouseEvent } from "react";

type Screenshot = { src: string; label: string };

export default function ProjectGallery({ project, images }: { project: string; images: Screenshot[] }) {
  const t = useTranslations("Projects.gallery");
  const [index, setIndex] = useState(0);
  const [expanded, setExpanded] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const dialogTitle = useId();
  const image = images[index];
  const title = t("title", { project });
  const caption = t("position", { current: index + 1, total: images.length, image: image.label });
  const multiple = images.length > 1;

  function move(offset: number) {
    setIndex((current) => (current + offset + images.length) % images.length);
  }

  function handleArrows(event: KeyboardEvent<HTMLElement>) {
    if (!multiple || (event.key !== "ArrowLeft" && event.key !== "ArrowRight")) return;
    event.preventDefault();
    move(event.key === "ArrowLeft" ? -1 : 1);
  }

  function closeOnBackdrop(event: MouseEvent<HTMLDialogElement>) {
    if (event.target === event.currentTarget) dialog.current?.close();
  }

  const navigation = multiple && (
    <div className="gallery-nav">
      <button type="button" className="icon-button" aria-label={t("previous")} onClick={() => move(-1)}>
        <ChevronLeft size={18} aria-hidden="true" />
      </button>
      <button type="button" className="icon-button" aria-label={t("next")} onClick={() => move(1)}>
        <ChevronRight size={18} aria-hidden="true" />
      </button>
    </div>
  );

  return (
    <>
      <section aria-label={title} onKeyDown={handleArrows} className="gallery">
        <div className="window">
          <div className="window-bar" aria-hidden="true">
            <span className="window-dots"><i /><i /><i /></span>
            <span className="window-title">{project} — {image.label}</span>
          </div>
          <button
            ref={trigger}
            type="button"
            aria-label={t("expand", { image: image.label })}
            aria-haspopup="dialog"
            className="gallery-stage"
            onClick={() => {
              dialog.current?.showModal();
              setExpanded(true);
            }}
          >
            <Image
              key={image.src}
              src={image.src}
              alt=""
              fill
              sizes="(min-width: 1200px) 680px, (min-width: 960px) 58vw, 92vw"
              className="gallery-image"
            />
            <span className="gallery-zoom" aria-hidden="true">
              <Maximize2 size={16} />
            </span>
          </button>
          {multiple && (
            <div className="gallery-progress" aria-hidden="true">
              <span style={{ width: `${((index + 1) / images.length) * 100}%` }} />
            </div>
          )}
        </div>

        <div className="gallery-toolbar">
          <p role={expanded ? undefined : "status"} className="gallery-caption">{caption}</p>
          {navigation}
        </div>

        {multiple && (
          <ul className="gallery-thumbs">
            {images.map((item, position) => (
              <li key={item.src}>
                <button
                  type="button"
                  className="gallery-thumb"
                  aria-label={t("select", { image: item.label })}
                  aria-current={index === position ? "true" : undefined}
                  title={item.label}
                  onClick={() => setIndex(position)}
                >
                  <Image src={item.src} alt="" fill sizes="128px" />
                </button>
              </li>
            ))}
          </ul>
        )}
      </section>

      <dialog
        ref={dialog}
        aria-labelledby={dialogTitle}
        onKeyDown={handleArrows}
        onClick={closeOnBackdrop}
        onClose={() => {
          setExpanded(false);
          trigger.current?.focus();
        }}
        className="lightbox"
      >
        <div className="lightbox-header">
          <h4 id={dialogTitle}>{title}</h4>
          <button type="button" className="icon-button" aria-label={t("close")} onClick={() => dialog.current?.close()}>
            <X size={18} aria-hidden="true" />
          </button>
        </div>
        {expanded && (
          <div className="lightbox-stage">
            <Image
              key={image.src}
              src={image.src}
              alt={image.label}
              fill
              sizes="(min-width: 1340px) 1240px, 94vw"
              className="gallery-image-contain"
            />
          </div>
        )}
        <div className="gallery-toolbar">
          <p role="status" className="gallery-caption">{caption}</p>
          {navigation}
        </div>
      </dialog>
    </>
  );
}
