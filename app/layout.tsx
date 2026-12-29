import type { Metadata } from "next";
import type { ReactNode } from "react";
import "@fontsource-variable/instrument-sans";
import "@fontsource-variable/jost";
import "./globals.css";

export const metadata: Metadata = { metadataBase: new URL("https://hadihajali.de") };

// <html> steht in portfolio.tsx, weil Sprache und Leserichtung von der Seite abhängen.
export default function RootLayout({ children }: { children: ReactNode }) {
  return children;
}
