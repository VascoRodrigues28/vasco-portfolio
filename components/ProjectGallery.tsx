"use client";

import { ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { useId, useRef, useState, type KeyboardEvent } from "react";

type Screenshot = { src: string; label: string };

const iconButton = "inline-grid size-11 shrink-0 place-items-center rounded-lg border border-white/10 text-zinc-200 transition-colors hover:bg-white/10 hover:text-emerald-400 focus-visible:outline-2 focus-visible:outline-emerald-400";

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

  function move(offset: number) {
    setIndex((current) => (current + offset + images.length) % images.length);
  }

  function handleArrows(event: KeyboardEvent<HTMLElement>) {
    if (images.length < 2 || (event.key !== "ArrowLeft" && event.key !== "ArrowRight")) return;
    event.preventDefault();
    move(event.key === "ArrowLeft" ? -1 : 1);
  }

  const controls = images.length > 1 && (
    <div className="flex flex-wrap items-center justify-center">
      <button type="button" className={iconButton} aria-label={t("previous")} onClick={() => move(-1)}>
        <ChevronLeft size={20} aria-hidden="true" />
      </button>
      {images.map((item, position) => (
        <button
          key={item.src}
          type="button"
          className="grid h-11 w-7 place-items-center rounded-md hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-emerald-400 sm:w-9"
          aria-label={t("select", { image: item.label })}
          aria-current={index === position ? "true" : undefined}
          onClick={() => setIndex(position)}
        >
          <span aria-hidden="true" className={index === position ? "h-2 w-4 rounded-full bg-emerald-400" : "size-2 rounded-full bg-zinc-500"} />
        </button>
      ))}
      <button type="button" className={iconButton} aria-label={t("next")} onClick={() => move(1)}>
        <ChevronRight size={20} aria-hidden="true" />
      </button>
    </div>
  );

  return (
    <>
      <section aria-label={title} onKeyDown={handleArrows} className="bg-zinc-950/60 px-3 py-4 sm:px-8 sm:py-6">
        <button
          ref={trigger}
          type="button"
          aria-label={t("expand", { image: image.label })}
          aria-haspopup="dialog"
          className="group relative block aspect-video w-full overflow-hidden rounded-lg border border-white/10 bg-zinc-950 transition-colors hover:border-emerald-400/50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400"
          onClick={() => {
            dialog.current?.showModal();
            setExpanded(true);
          }}
        >
          <Image key={image.src} src={image.src} alt={image.label} fill sizes="(min-width: 1080px) 958px, (min-width: 640px) calc(100vw - 114px), calc(100vw - 74px)" className="object-contain motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:scale-[1.01]" />
          <span className="absolute right-3 top-3 grid size-10 place-items-center rounded-lg border border-white/15 bg-zinc-950/90 text-white group-hover:text-emerald-400">
            <Maximize2 size={18} aria-hidden="true" />
          </span>
        </button>
        <p role="status" className="my-3 text-center text-sm text-zinc-300">{caption}</p>
        {controls}
      </section>

      <dialog
        ref={dialog}
        aria-labelledby={dialogTitle}
        onKeyDown={handleArrows}
        onClose={() => {
          setExpanded(false);
          trigger.current?.focus();
        }}
        className="m-auto max-h-[96dvh] w-[96vw] max-w-7xl overflow-auto rounded-xl border border-white/15 bg-zinc-950 p-3 text-white backdrop:bg-black/85 sm:p-5"
      >
        <div className="mb-3 flex items-center justify-between gap-4">
          <h4 id={dialogTitle} className="font-semibold">{title}</h4>
          <button type="button" className={iconButton} aria-label={t("close")} onClick={() => dialog.current?.close()}>
            <X size={20} aria-hidden="true" />
          </button>
        </div>
        {expanded && (
          <div className="relative h-[min(65dvh,70vw)]">
            <Image src={image.src} alt={image.label} fill sizes="(min-width: 1340px) 1240px, 92vw" className="object-contain" />
          </div>
        )}
        <p role="status" className="my-3 text-center text-sm text-zinc-300">{caption}</p>
        {controls}
      </dialog>
    </>
  );
}
