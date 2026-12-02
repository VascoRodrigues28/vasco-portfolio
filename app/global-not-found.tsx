import type { Metadata } from "next";
import Link from "next/link";
import { fontVariables } from "@/lib/fonts";
import { themeScript } from "@/lib/theme-script";
import pt from "@/messages/pt.json";
import en from "@/messages/en.json";
import "./globals.css";

// Rendered for any URL that matches no route. It has no locale context, so it
// speaks both languages and links to both home pages.
export const metadata: Metadata = {
  title: `404 — ${pt.NotFound.metaTitle} · ${en.NotFound.metaTitle} | Vasco Rodrigues`,
  robots: { index: false, follow: true },
};

export default function GlobalNotFound() {
  return (
    <html lang="pt-PT" className={fontVariables} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <main id="main" className="not-found">
          <div className="hero-backdrop" aria-hidden="true">
            <div className="hero-mesh"><i /><i /><i /></div>
            <div className="hero-grid" />
          </div>
          <p className="not-found-code mono" aria-hidden="true">404</p>

          <h1 className="not-found-title">{pt.NotFound.title}</h1>
          <p className="not-found-description">{pt.NotFound.description}</p>

          <p className="not-found-title not-found-alt" lang="en">{en.NotFound.title}</p>
          <p className="not-found-description" lang="en">{en.NotFound.description}</p>

          <div className="not-found-actions">
            <Link href="/pt" className="button button-primary">{pt.NotFound.back}</Link>
            <Link href="/en" className="button button-secondary" lang="en">{en.NotFound.back}</Link>
          </div>
        </main>
      </body>
    </html>
  );
}
