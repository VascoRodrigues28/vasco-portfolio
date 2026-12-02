"use client";

import { useEffect } from "react";

/**
 * Page-wide interaction layer, all from a handful of passive listeners:
 * - `[data-reveal]`   fades/slides in when it enters the viewport (any browser)
 * - `[data-spotlight]` gets `--mx/--my` for the pointer-follow border glow
 * - `[data-magnetic]` leans towards the pointer
 * - `[data-tilt]`     gets `--rx/--ry/--px/--py` for a 3D tilt + parallax
 * - `.cursor-glow`    follows the pointer; `--scroll` drives the progress bar
 * Content is never hidden without JavaScript: elements already on screen are
 * revealed before `data-js` switches the hidden state on.
 */
export default function Effects() {
  useEffect(() => {
    const root = document.documentElement;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const cleanups: (() => void)[] = [];

    // --- Reveal on scroll -------------------------------------------------
    // "static": already visible when tracked (no animation, no flash); "in": animates in.
    const reveal = (element: Element, mode: "static" | "in") => element.setAttribute("data-revealed", mode);
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          reveal(entry.target, "in");
          observer.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
    );

    const track = (scope: ParentNode) => {
      scope.querySelectorAll("[data-reveal]:not([data-revealed])").forEach((element) => {
        // Anything at or above the fold (e.g. after a language switch mid-page or
        // a deep link) is shown at once; only content below the fold animates in.
        const rect = element.getBoundingClientRect();
        if (rect.top < window.innerHeight) reveal(element, "static");
        else observer.observe(element);
      });
    };

    track(document);
    root.dataset.js = "";

    const mutations = new MutationObserver((records) => {
      for (const record of records) {
        record.addedNodes.forEach((node) => {
          if (node instanceof Element) track(node.parentNode ?? node);
        });
      }
    });
    mutations.observe(document.body, { childList: true, subtree: true });
    cleanups.push(() => {
      observer.disconnect();
      mutations.disconnect();
    });

    // --- Scroll progress ----------------------------------------------------
    let scrollFrame = 0;
    const onScroll = () => {
      cancelAnimationFrame(scrollFrame);
      scrollFrame = requestAnimationFrame(() => {
        const max = root.scrollHeight - window.innerHeight;
        root.style.setProperty("--scroll", String(max > 0 ? window.scrollY / max : 0));
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    cleanups.push(() => window.removeEventListener("scroll", onScroll));

    // --- Pointer effects (desktop only, motion allowed) ---------------------
    if (finePointer) {
      let frame = 0;
      let magnet: HTMLElement | null = null;
      let tilt: HTMLElement | null = null;

      const onMove = (event: PointerEvent) => {
        cancelAnimationFrame(frame);
        frame = requestAnimationFrame(() => {
          const target = event.target instanceof Element ? event.target : null;

          root.style.setProperty("--cx", `${event.clientX}px`);
          root.style.setProperty("--cy", `${event.clientY}px`);

          const spotlight = target?.closest<HTMLElement>("[data-spotlight]");
          if (spotlight) {
            const rect = spotlight.getBoundingClientRect();
            spotlight.style.setProperty("--mx", `${event.clientX - rect.left}px`);
            spotlight.style.setProperty("--my", `${event.clientY - rect.top}px`);
          }

          if (reduceMotion) return;

          const nextMagnet = target?.closest<HTMLElement>("[data-magnetic]") ?? null;
          if (magnet && magnet !== nextMagnet) magnet.style.removeProperty("transform");
          magnet = nextMagnet;
          if (magnet) {
            const rect = magnet.getBoundingClientRect();
            const x = (event.clientX - (rect.left + rect.width / 2)) * 0.22;
            const y = (event.clientY - (rect.top + rect.height / 2)) * 0.3;
            magnet.style.transform = `translate(${x}px, ${y}px)`;
          }

          const nextTilt = target?.closest<HTMLElement>("[data-tilt]") ?? null;
          if (tilt && tilt !== nextTilt) {
            for (const name of ["--rx", "--ry", "--px", "--py"]) tilt.style.removeProperty(name);
          }
          tilt = nextTilt;
          if (tilt) {
            const rect = tilt.getBoundingClientRect();
            const px = (event.clientX - rect.left) / rect.width - 0.5;
            const py = (event.clientY - rect.top) / rect.height - 0.5;
            tilt.style.setProperty("--rx", `${(-py * 8).toFixed(2)}deg`);
            tilt.style.setProperty("--ry", `${(px * 10).toFixed(2)}deg`);
            tilt.style.setProperty("--px", px.toFixed(3));
            tilt.style.setProperty("--py", py.toFixed(3));
          }
        });
      };

      const onLeave = () => {
        magnet?.style.removeProperty("transform");
        magnet = null;
      };

      window.addEventListener("pointermove", onMove, { passive: true });
      document.addEventListener("pointerleave", onLeave);
      root.dataset.pointer = "fine";
      cleanups.push(() => {
        window.removeEventListener("pointermove", onMove);
        document.removeEventListener("pointerleave", onLeave);
        cancelAnimationFrame(frame);
      });
    }

    return () => {
      cancelAnimationFrame(scrollFrame);
      cleanups.forEach((cleanup) => cleanup());
    };
  }, []);

  return null;
}
