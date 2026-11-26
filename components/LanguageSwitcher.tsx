
"use client";

import { useLocale } from "next-intl";
import { usePathname, useRouter } from "next/navigation";
import { useTransition } from "react";

export default function LanguageSwitcher() {
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  function changeLanguage(nextLocale: "pt" | "en") {
    if (nextLocale === locale) return;

    const segments = pathname.split("/");

    // Substitui o idioma no URL
    segments[1] = nextLocale;

    const newPath = segments.join("/") || `/${nextLocale}`;

    startTransition(() => {
      router.replace(newPath);
    });
  }

  return (
    <div className="flex items-center gap-1 rounded-lg border border-zinc-700 bg-zinc-900 p-1">
      {(["pt", "en"] as const).map((lang) => (
        <button
          key={lang}
          type="button"
          disabled={isPending}
          onClick={() => changeLanguage(lang)}
          className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-all ${
            locale === lang
              ? "bg-emerald-600 text-white"
              : "text-zinc-400 hover:bg-zinc-800 hover:text-white"
          }`}
        >
          {lang.toUpperCase()}
        </button>
      ))}
    </div>
  );
}
