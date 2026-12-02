type OgFont = { name: string; data: ArrayBuffer; weight: 400 | 600; style: "normal" | "italic" };

/**
 * Fetches a Google font as TTF for `next/og` (Satori cannot read woff2).
 * Runs at build time, since the OG images are statically generated. If the
 * network is unavailable it returns nothing and the image falls back to the
 * default font instead of failing the build.
 */
async function loadGoogleFont(family: string, axis: string, text: string) {
  const url = `https://fonts.googleapis.com/css2?family=${family}:${axis}&text=${encodeURIComponent(text)}`;
  const css = await (await fetch(url)).text();
  const source = css.match(/src: url\((.+?)\) format\('(opentype|truetype)'\)/)?.[1];
  if (!source) throw new Error(`No TTF source for ${family}`);
  return (await fetch(source)).arrayBuffer();
}

export async function loadOgFonts(text: string): Promise<OgFont[]> {
  try {
    const [regular, semibold, serif] = await Promise.all([
      loadGoogleFont("Geist", "wght@400", text),
      loadGoogleFont("Geist", "wght@600", text),
      loadGoogleFont("Instrument+Serif", "ital@1", text),
    ]);

    return [
      { name: "Geist", data: regular, weight: 400, style: "normal" },
      { name: "Geist", data: semibold, weight: 600, style: "normal" },
      { name: "Instrument Serif", data: serif, weight: 400, style: "italic" },
    ];
  } catch {
    return [];
  }
}
