"use client";

import { useLocale, useTranslations } from "next-intl";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useTransition } from "react";
import { routing } from "@/i18n/routing";

const names = { pt: "Português", en: "English" } as const;

// Survives the remount of the [locale] tree so focus can return to the switcher.
const FOCUS_KEY = "language-switcher-focus";

export default function LanguageSwitcher() {
  const t = useTranslations("Navbar");
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const activeButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    try {
      if (sessionStorage.getItem(FOCUS_KEY) !== "1") return;
      sessionStorage.removeItem(FOCUS_KEY);
    } catch {
      return;
    }
    activeButton.current?.focus();
  }, [locale]);

  function changeLanguage(nextLocale: (typeof routing.locales)[number]) {
    if (nextLocale === locale || isPending) return;

    // Swap the locale segment while keeping the rest of the path, query and hash.
    const segments = pathname.split("/");
    segments[1] = nextLocale;
    const nextPath = segments.join("/") || `/${nextLocale}`;

    try {
      sessionStorage.setItem(FOCUS_KEY, "1");
    } catch {}
    startTransition(() => {
      router.replace(`${nextPath}${window.location.search}${window.location.hash}`, { scroll: false });
    });
  }

  return (
    <div className="language-switcher" role="group" aria-label={t("language")} data-pending={isPending || undefined}>
      {routing.locales.map((lang) => (
        <button
          key={lang}
          ref={locale === lang ? activeButton : undefined}
          type="button"
          aria-pressed={locale === lang}
          aria-disabled={isPending || undefined}
          onClick={() => changeLanguage(lang)}
        >
          {lang.toUpperCase()}
          <span className="sr-only" lang={lang}> – {names[lang]}</span>
        </button>
      ))}
    </div>
  );
}
