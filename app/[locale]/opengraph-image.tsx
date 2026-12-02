import { ImageResponse } from "next/og";
import { getTranslations } from "next-intl/server";
import { routing } from "@/i18n/routing";
import { loadOgFonts } from "@/lib/og-fonts";

export const alt = "Vasco Rodrigues";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

const stack = ["Next.js", "TypeScript", "FastAPI", "PostgreSQL"];

export default async function OpengraphImage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Metadata" });
  const jobTitle = t("jobTitle");
  const [lead, accent] = t("ogTagline").split("|");
  const fonts = await loadOgFonts(["VR", "Vasco Rodrigues", jobTitle, lead, accent, ...stack].join(""));

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: "#07070d",
          backgroundImage:
            "radial-gradient(circle at 88% -5%, rgba(147,51,234,.55), transparent 45%), radial-gradient(circle at 60% -20%, rgba(79,70,229,.6), transparent 50%), radial-gradient(circle at 105% 75%, rgba(219,39,119,.35), transparent 40%)",
          color: "#f1f1f6",
          fontFamily: "Geist",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: 64,
              height: 64,
              borderRadius: 16,
              background: "linear-gradient(135deg, #6366f1, #a855f7 55%, #ec4899)",
              color: "#ffffff",
              fontSize: 26,
              fontWeight: 600,
              letterSpacing: "-0.04em",
            }}
          >
            VR
          </div>
          <div style={{ display: "flex", fontSize: 26, color: "#c4b5fd", letterSpacing: "0.02em" }}>{jobTitle}</div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div style={{ display: "flex", fontSize: 100, fontWeight: 600, letterSpacing: "-0.045em", lineHeight: 1 }}>
            Vasco Rodrigues
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", fontSize: 44, color: "#a9abbf", lineHeight: 1.2 }}>
            <span>{lead}</span>
            {accent && (
              <span style={{ fontFamily: "Instrument Serif", fontStyle: "italic", color: "#f0abfc", marginLeft: 12 }}>
                {accent}
              </span>
            )}
          </div>
        </div>

        <div style={{ display: "flex", gap: 14 }}>
          {stack.map((item) => (
            <div
              key={item}
              style={{
                display: "flex",
                padding: "10px 22px",
                borderRadius: 999,
                border: "1px solid rgba(255,255,255,.16)",
                background: "rgba(255,255,255,.06)",
                fontSize: 24,
                color: "#d4d4e0",
              }}
            >
              {item}
            </div>
          ))}
        </div>
      </div>
    ),
    { ...size, fonts },
  );
}
