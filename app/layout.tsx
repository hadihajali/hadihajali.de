import type { Metadata } from "next";
import type { ReactNode } from "react";
import "@fontsource-variable/instrument-sans";
import "@fontsource-variable/jost";
import "./globals.css";

const title = "Hadi Al Hajali – Angehender Fachinformatiker aus Düsseldorf";
const description =
  "Portfolio von Hadi Al Hajali: Web-Apps mit Next.js und TypeScript, PC-Bau und Server. Auf der Suche nach einer Ausbildung als Fachinformatiker.";

export const metadata: Metadata = {
  metadataBase: new URL("https://hadihajali.de"),
  title,
  description,
  alternates: { canonical: "/" },
  openGraph: { title, description, url: "/", locale: "de_DE", type: "website", images: ["/images/hadidesk.png"] },
};

// Setzt das Design vor dem ersten Zeichnen, damit die Seite nicht aufblitzt.
const themeScript = `(function(){var t=null;try{t=localStorage.getItem("theme")}catch(e){}if(t!=="dark"&&t!=="light"){t=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"}document.documentElement.dataset.theme=t})()`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="de" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
