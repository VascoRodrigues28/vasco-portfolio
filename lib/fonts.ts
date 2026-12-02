import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";

const sans = Geist({ subsets: ["latin"], variable: "--font-geist", display: "swap" });
const mono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono", display: "swap" });
const serif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: "italic",
  variable: "--font-instrument",
  display: "swap",
});

/** Class names that expose the font CSS variables used by globals.css. */
export const fontVariables = `${sans.variable} ${mono.variable} ${serif.variable}`;
