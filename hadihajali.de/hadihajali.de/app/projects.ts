export type Project = {
  name: string;
  text: string;
  tags: string[];
  image: string;
  alt: string;
  demo: string;
  code: string;
};

// Neue Projekte einfach hier ergänzen. Das erste Projekt wird groß angezeigt.
export const projects: Project[] = [
  {
    name: "HadiDesk",
    text: "IT-Helpdesk-Ticketsystem als Demo mit drei Rollen, internen Notizen, Fristen nach Priorität (SLA) und Dashboard. Auf Deutsch, Arabisch und Englisch.",
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "Automatische Tests"],
    image: "/images/hadidesk.png",
    alt: "Dashboard von HadiDesk mit Tickets nach Status und Priorität",
    demo: "https://desk.hadihajali.de",
    code: "https://github.com/hadihajali/hadidesk",
  },
  {
    name: "HadiMonitor",
    text: "Infrastruktur-Dashboard als Demo mit simulierten CPU-, RAM- und Speicherwerten, Serververwaltung und Meldungen nach Schweregrad und Erkennungszeit. Auf Deutsch, Arabisch und Englisch.",
    tags: ["Next.js", "TypeScript", "Tailwind CSS"],
    image: "/images/hadimonitor.png",
    alt: "HadiMonitor-Dashboard mit simulierten Server- und Ressourcenwerten",
    demo: "https://monitor.hadihajali.de",
    code: "https://github.com/hadihajali/hadimonitor",
  },
  {
    name: "HadiPC",
    text: "PC-Konfigurator als Demo mit 190 Beispielkomponenten, Budgetplanung, Komponentenvergleich und zehn Kompatibilitätsprüfungen. Auf Deutsch, Arabisch und Englisch.",
    tags: ["Next.js", "TypeScript", "Tailwind CSS"],
    image: "/images/hadipc.png",
    alt: "HadiPC-Konfigurator mit Komponenten, Budget und Kompatibilitätsprüfung",
    demo: "https://pc.hadihajali.de",
    code: "https://github.com/hadihajali/hadipc",
  },
  {
    name: "Taschenrechner",
    text: "Wissenschaftlicher Rechner mit Verlauf, Speicherfunktionen und Tastatursteuerung, für Handy und Desktop.",
    tags: ["Next.js", "TypeScript", "Tailwind CSS"],
    image: "/images/taschenrechner.png",
    alt: "Taschenrechner mit Tastenfeld und Verlauf",
    demo: "https://cal.hadihajali.de",
    code: "https://github.com/hadihajali/calculator",
  },
  {
    name: "To-Do-Liste",
    text: "Einfache Web-App, um Aufgaben anzulegen, abzuhaken und zu löschen. Die Aufgaben bleiben im Browser gespeichert.",
    tags: ["Next.js", "TypeScript", "Tailwind CSS"],
    image: "/images/todo.png",
    alt: "To-Do-Liste mit Eingabefeld und Aufgaben",
    demo: "https://todo.hadihajali.de",
    code: "https://github.com/hadihajali/todo-list",
  },
];
