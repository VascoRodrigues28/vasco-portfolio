import { ArrowLeft } from "lucide-react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";

export default function NotFound() {
  const t = useTranslations("NotFound");

  return (
    <main id="main" className="not-found">
      <title>{`404 — ${t("metaTitle")} | Vasco Rodrigues`}</title>
      <meta name="robots" content="noindex" />
      <div className="hero-backdrop" aria-hidden="true">
        <div className="hero-mesh"><i /><i /><i /></div>
        <div className="hero-grid" />
      </div>
      <p className="not-found-code mono" aria-hidden="true">404</p>
      <h1 className="not-found-title">{t("title")}</h1>
      <p className="not-found-description">{t("description")}</p>
      <Link href="/" className="button button-primary">
        <ArrowLeft size={17} aria-hidden="true" />
        {t("back")}
      </Link>
    </main>
  );
}
