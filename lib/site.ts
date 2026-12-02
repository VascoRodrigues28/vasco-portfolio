const vercelUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL;

/** Public origin used for canonical URLs, Open Graph, sitemap and robots. */
export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ?? (vercelUrl ? `https://${vercelUrl}` : "http://localhost:3000")
).replace(/\/$/, "");

export const themeColors = { light: "#fbfbfd", dark: "#07070d" } as const;

export const person = {
  name: "Vasco Rodrigues",
  github: "https://github.com/VascoRodrigues28",
  linkedin: "https://www.linkedin.com/in/vasco-rodrigues-521b983aa/",
} as const;
