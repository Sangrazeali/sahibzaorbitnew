import localFont from "next/font/local";
import { JetBrains_Mono } from "next/font/google";

/**
 * Self-hosted brand faces (Fontshare) loaded via next/font/local — zero layout
 * shift, no runtime external requests. Variable faces keep the payload tiny.
 */
export const clashDisplay = localFont({
  src: "../fonts/ClashDisplay-Variable.woff2",
  variable: "--font-clash",
  display: "swap",
  weight: "200 700",
  fallback: ["ui-sans-serif", "system-ui", "sans-serif"],
});

export const satoshi = localFont({
  src: "../fonts/Satoshi-Variable.woff2",
  variable: "--font-satoshi",
  display: "swap",
  weight: "300 900",
  fallback: ["ui-sans-serif", "system-ui", "sans-serif"],
});

/** JetBrains Mono — self-hosted at build time by next/font/google. */
export const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "700"],
});

export const fontVariables = `${clashDisplay.variable} ${satoshi.variable} ${jetbrainsMono.variable}`;
