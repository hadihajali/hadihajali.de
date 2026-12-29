export type Lang = "de" | "en" | "ar";

type Text = {
  title: string;
  description: string;
  nav: { label: string; projects: string; skills: string; contact: string };
  languageLabel: string;
  themeLabel: string;
  heroTitle: string;
  heroText: string;
  seeProjects: string;
  demo: string;
  code: string;
  portraitAlt: string;
  /** Beschreibungen in derselben Reihenfolge wie in projects.ts */
  projects: { name: string; text: string; alt: string }[];
  tests: string;
  pcTitle: string;
  pcText: string;
  siteTitle: string;
  siteText: string;
  programming: string;
  tools: string;
  linux: string;
  spoken: string;
  languages: [string, string][];
  whyTitle: string;
  whyText: string;
  contactText: string;
  email: string;
  phone: string;
};

export const languages: { lang: Lang; href: string; short: string; name: string }[] = [
  { lang: "de", href: "/", short: "DE", name: "Deutsch" },
  { lang: "en", href: "/en", short: "EN", name: "English" },
  { lang: "ar", href: "/ar", short: "AR", name: "العربية" },
];

export const content: Record<Lang, Text> = {
  de: {
    title: "Hadi Al Hajali – Angehender Fachinformatiker aus Düsseldorf",
    description:
      "Portfolio von Hadi Al Hajali: Web-Apps mit Next.js und TypeScript, PC-Bau und Server. Auf der Suche nach einer Ausbildung als Fachinformatiker.",
    nav: { label: "Hauptnavigation", projects: "Projekte", skills: "Fähigkeiten", contact: "Kontakt" },
    languageLabel: "Sprache",
    themeLabel: "Helles oder dunkles Design",
    heroTitle: "Hallo, ich bin Hadi.",
    heroText:
      "Ich komme aus Düsseldorf und möchte Fachinformatiker für Systemintegration oder Anwendungsentwicklung werden. Ich habe über 15 PCs geplant, gebaut und eingerichtet, einen eigenen Server betrieben und mehrere Web-Apps entwickelt.",
    seeProjects: "Projekte ansehen",
    demo: "Demo öffnen",
    code: "Code auf GitHub",
    portraitAlt: "Porträt von Hadi Al Hajali",
    projects: [
      {
        name: "HadiDesk",
        text: "IT-Helpdesk-Ticketsystem als Demo mit drei Rollen, internen Notizen, Fristen nach Priorität (SLA) und Dashboard. Auf Deutsch, Arabisch und Englisch.",
        alt: "Dashboard von HadiDesk mit Tickets nach Status und Priorität",
      },
      {
        name: "HadiMonitor",
        text: "Infrastruktur-Dashboard als Demo mit simulierten CPU-, RAM- und Speicherwerten, Serververwaltung und Meldungen nach Schweregrad und Erkennungszeit. Auf Deutsch, Arabisch und Englisch.",
        alt: "HadiMonitor-Dashboard mit simulierten Server- und Ressourcenwerten",
      },
      {
        name: "HadiPC",
        text: "PC-Konfigurator als Demo mit 190 Beispielkomponenten, Budgetplanung, Komponentenvergleich und zehn Kompatibilitätsprüfungen. Auf Deutsch, Arabisch und Englisch.",
        alt: "HadiPC-Konfigurator mit Komponenten, Budget und Kompatibilitätsprüfung",
      },
      {
        name: "Taschenrechner",
        text: "Wissenschaftlicher Rechner mit Verlauf, Speicherfunktionen und Tastatursteuerung, für Handy und Desktop.",
        alt: "Taschenrechner mit Tastenfeld und Verlauf",
      },
      {
        name: "To-Do-Liste",
        text: "Einfache Web-App, um Aufgaben anzulegen, abzuhaken und zu löschen. Die Aufgaben bleiben im Browser gespeichert.",
        alt: "To-Do-Liste mit Eingabefeld und Aufgaben",
      },
    ],
    tests: "Automatische Tests",
    pcTitle: "PC-Bau und Server",
    pcText:
      "Über 15 PCs für Gaming und Office geplant, zusammengebaut und eingerichtet, inklusive Fehleranalyse (Hardware, Temperatur, Treiber) und BIOS-Optimierung. Außerdem einen eigenen Gameserver für eine private Gruppe eingerichtet und betrieben (Plugins, Konfiguration).",
    siteTitle: "Diese Website",
    siteText:
      "Umgesetzt mit Next.js und TypeScript in drei Sprachen, gehostet auf Vercel mit eigener Domain. Die erste Version lief mit WordPress.",
    programming: "Programmierung",
    tools: "Tools und Systeme",
    linux: "Linux (Grundkenntnisse)",
    spoken: "Sprachen",
    languages: [
      ["Arabisch", "Muttersprache"],
      ["Deutsch", "Verhandlungssicher"],
      ["Englisch", "Gut (B2)"],
    ],
    whyTitle: "Warum ich?",
    whyText:
      "Ich lerne am liebsten an eigenen Projekten und arbeite mich schnell in neue Themen ein. Ich bin zuverlässig und hole nebenbei mein Abitur nach.",
    contactText: "Sie suchen einen motivierten Auszubildenden? Ich freue mich über Ihre Nachricht.",
    email: "E-Mail",
    phone: "Telefon",
  },
  en: {
    title: "Hadi Al Hajali – Aspiring IT specialist from Düsseldorf",
    description:
      "Portfolio of Hadi Al Hajali: web apps with Next.js and TypeScript, PC building and servers. Looking for an IT apprenticeship (Ausbildung) in Germany.",
    nav: { label: "Main navigation", projects: "Projects", skills: "Skills", contact: "Contact" },
    languageLabel: "Language",
    themeLabel: "Light or dark theme",
    heroTitle: "Hi, I'm Hadi.",
    heroText:
      "I live in Düsseldorf and want to train as an IT specialist (Fachinformatiker) in system integration or application development. I have planned, built and set up more than 15 PCs, run my own server and developed several web apps.",
    seeProjects: "See projects",
    demo: "Open demo",
    code: "Code on GitHub",
    portraitAlt: "Portrait of Hadi Al Hajali",
    projects: [
      {
        name: "HadiDesk",
        text: "Demo of an IT helpdesk ticket system with three roles, internal notes, priority-based deadlines (SLA) and a dashboard. In German, Arabic and English.",
        alt: "HadiDesk dashboard with tickets by status and priority",
      },
      {
        name: "HadiMonitor",
        text: "Demo of an infrastructure dashboard with simulated CPU, RAM and storage values, server management, and alerts with severity and detection time. In German, Arabic and English.",
        alt: "HadiMonitor dashboard with simulated server and resource values",
      },
      {
        name: "HadiPC",
        text: "Demo of a PC configurator with 190 sample components, budget planning, component comparison and ten compatibility checks. In German, Arabic and English.",
        alt: "HadiPC configurator with components, budget and compatibility check",
      },
      {
        name: "Calculator",
        text: "Scientific calculator with history, memory functions and keyboard control, for mobile and desktop.",
        alt: "Calculator with keypad and history",
      },
      {
        name: "To-do list",
        text: "Simple web app for adding, checking off and deleting tasks. Tasks are saved in the browser.",
        alt: "To-do list with input field and tasks",
      },
    ],
    tests: "Automated tests",
    pcTitle: "PC building and servers",
    pcText:
      "Planned, assembled and set up more than 15 gaming and office PCs, including troubleshooting (hardware, temperature, drivers) and BIOS tuning. Also set up and ran a game server for a private group (plugins, configuration).",
    siteTitle: "This website",
    siteText:
      "Built with Next.js and TypeScript in three languages, hosted on Vercel with its own domain. The first version ran on WordPress.",
    programming: "Programming",
    tools: "Tools and systems",
    linux: "Linux (basics)",
    spoken: "Languages",
    languages: [
      ["Arabic", "Native"],
      ["German", "Fluent"],
      ["English", "Good (B2)"],
    ],
    whyTitle: "Why me?",
    whyText:
      "I learn best by working on my own projects and get up to speed on new topics quickly. I am reliable, and I am currently studying for my Abitur (university entrance qualification) at evening school.",
    contactText: "Looking for a motivated apprentice? I look forward to hearing from you.",
    email: "Email",
    phone: "Phone",
  },
  ar: {
    title: "Hadi Al Hajali – مشاريع ويب وتقنية معلومات من دوسلدورف",
    description: "الموقع الشخصي لهادي: تطبيقات ويب بـ Next.js وTypeScript، وتجميع حواسيب وإدارة خوادم.",
    nav: { label: "القائمة الرئيسية", projects: "المشاريع", skills: "المهارات", contact: "التواصل" },
    languageLabel: "اللغة",
    themeLabel: "الوضع الفاتح أو الداكن",
    heroTitle: "مرحبًا، أنا هادي.",
    heroText:
      "أعيش في دوسلدورف وأبحث عن تدريب مهني (Ausbildung) في تقنية المعلومات، في تخصص تكامل الأنظمة أو تطوير التطبيقات. جمّعتُ وجهّزتُ أكثر من 15 حاسوبًا، وأدرتُ خادمًا خاصًا بي، وطوّرتُ عدة تطبيقات ويب.",
    seeProjects: "شاهد المشاريع",
    demo: "جرّب المشروع",
    code: "الكود على GitHub",
    portraitAlt: "صورة شخصية لهادي",
    projects: [
      {
        name: "HadiDesk",
        text: "مشروع تجريبي: نظام تذاكر للدعم التقني بثلاثة أدوار، وملاحظات داخلية، ومواعيد نهائية حسب الأولوية (SLA)، ولوحة معلومات. بالألمانية والعربية والإنجليزية.",
        alt: "لوحة معلومات HadiDesk مع التذاكر حسب الحالة والأولوية",
      },
      {
        name: "HadiMonitor",
        text: "مشروع تجريبي: لوحة لمراقبة الخوادم تعرض بيانات افتراضية للمعالج والذاكرة والتخزين، مع إدارة الخوادم وتنبيهات توضّح درجة الخطورة ووقت الاكتشاف. بالألمانية والعربية والإنجليزية.",
        alt: "لوحة HadiMonitor مع بيانات افتراضية للخوادم والموارد",
      },
      {
        name: "HadiPC",
        text: "مشروع تجريبي: أداة لاختيار قطع الحاسوب تضم 190 قطعة كأمثلة، مع حساب الميزانية ومقارنة القطع وعشرة فحوص للتوافق. بالألمانية والعربية والإنجليزية.",
        alt: "أداة HadiPC مع القطع والميزانية وفحص التوافق",
      },
      {
        name: "آلة حاسبة",
        text: "آلة حاسبة علمية مع سجل للعمليات ووظائف ذاكرة وتحكم بلوحة المفاتيح، للهاتف والحاسوب.",
        alt: "آلة حاسبة مع لوحة أزرار وسجل",
      },
      {
        name: "قائمة المهام",
        text: "تطبيق ويب بسيط لإضافة المهام ووضع علامة على المنجز منها وحذفها. تبقى المهام محفوظة في المتصفح.",
        alt: "قائمة مهام مع حقل إدخال ومهام",
      },
    ],
    tests: "اختبارات آلية",
    pcTitle: "تجميع الحواسيب والخوادم",
    pcText:
      "اخترتُ قطع أكثر من 15 حاسوبًا للألعاب والعمل المكتبي وجمّعتها وجهّزتها، بما في ذلك تشخيص الأعطال (القطع والحرارة والتعريفات) وضبط إعدادات BIOS. كما أنشأتُ خادم ألعاب لمجموعة خاصة وأدرته (الإضافات والإعدادات).",
    siteTitle: "هذا الموقع",
    siteText: "مبني باستخدام Next.js وTypeScript، ومتاح بثلاث لغات، ومستضاف على Vercel بنطاق خاص. كانت النسخة الأولى تعمل على WordPress.",
    programming: "البرمجة",
    tools: "الأدوات والأنظمة",
    linux: "Linux (أساسيات)",
    spoken: "اللغات",
    languages: [
      ["العربية", "اللغة الأم"],
      ["الألمانية", "بطلاقة"],
      ["الإنجليزية", "جيدة (B2)"],
    ],
    whyTitle: "لماذا أنا؟",
    whyText:
      "أحب التعلّم من خلال مشاريعي الخاصة، وأستوعب المواضيع الجديدة بسرعة. ألتزم بما أتعهد به، وأدرس حاليًا في مدرسة مسائية للحصول على الشهادة الثانوية الألمانية (Abitur).",
    contactText: "هل تبحثون عن متدرّب لديه الحافز والرغبة في التعلّم؟ يسعدني تواصلكم معي.",
    email: "البريد الإلكتروني",
    phone: "الهاتف",
  },
};
