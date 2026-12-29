import type { Metadata } from "next";
import Image from "next/image";
import type { ReactNode } from "react";
import { content, languages, type Lang } from "./content";
import { projects, projectTags } from "./projects";
import { ThemeToggle } from "./theme-toggle";

const programming = ["Python", "Java", "HTML/CSS", "JavaScript", "TypeScript", "Next.js", "Tailwind CSS"];
const tools = ["Git", "Visual Studio Code", "Vercel", "WordPress", "Microsoft Office", "Windows 10/11"];
const locales = { de: "de_DE", en: "en_US", ar: "ar" };

// Setzt das Design vor dem ersten Zeichnen, damit die Seite nicht aufblitzt.
const themeScript = `(function(){var t=null;try{t=localStorage.getItem("theme")}catch(e){}if(t!=="dark"&&t!=="light"){t=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"}document.documentElement.dataset.theme=t})()`;

export function pageMetadata(lang: Lang): Metadata {
  const { title, description } = content[lang];
  const path = languages.find((entry) => entry.lang === lang)!.href;
  return {
    title,
    description,
    alternates: { canonical: path, languages: { de: "/", en: "/en", ar: "/ar", "x-default": "/" } },
    openGraph: { title, description, url: path, locale: locales[lang], type: "website", images: ["/images/hadidesk.png"] },
  };
}

export function Shell({ lang, children }: { lang: Lang; children: ReactNode }) {
  return (
    <html lang={lang} dir={lang === "ar" ? "rtl" : "ltr"} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}

function Chips({ items }: { items: string[] }) {
  return (
    <ul className="chips">
      {items.map((item) => (
        <li key={item}>
          <bdi>{item}</bdi>
        </li>
      ))}
    </ul>
  );
}

export function Portfolio({ lang }: { lang: Lang }) {
  const t = content[lang];

  return (
    <Shell lang={lang}>
      <header className="nav">
        <div className="wrap">
          <a className="brand" href="#start">Hadi Al Hajali</a>
          <nav className="sections" aria-label={t.nav.label}>
            <a href="#projekte">{t.nav.projects}</a>
            <a href="#faehigkeiten">{t.nav.skills}</a>
            <a href="#kontakt">{t.nav.contact}</a>
          </nav>
          <nav className="languages" aria-label={t.languageLabel}>
            {languages.map((entry) => (
              <a
                key={entry.lang}
                href={entry.href}
                hrefLang={entry.lang}
                lang={entry.lang}
                title={entry.name}
                aria-label={entry.name}
                aria-current={entry.lang === lang ? "page" : undefined}
              >
                {entry.short}
              </a>
            ))}
          </nav>
          <ThemeToggle label={t.themeLabel} />
        </div>
      </header>

      <main>
        <section className="wrap hero" id="start">
          <div>
            <h1>{t.heroTitle}</h1>
            <p>{t.heroText}</p>
            <div className="buttons">
              <a className="button" href="#projekte">{t.seeProjects}</a>
              <a className="button ghost" href="#kontakt">{t.nav.contact}</a>
            </div>
          </div>
          <Image className="portrait" src="/images/hadi.jpg" alt={t.portraitAlt} width={440} height={440} preload />
        </section>

        <section className="wrap sec" id="projekte">
          <h2>{t.nav.projects}</h2>
          <div className="grid">
            {projects.map((project, index) => {
              const text = t.projects[index];
              const feature = index === 0;
              return (
                <article key={project.demo} className={feature ? "card feature" : "card"}>
                  <figure>
                    <Image
                      src={project.image}
                      alt={text.alt}
                      width={1280}
                      height={800}
                      sizes={feature ? "(max-width: 820px) 100vw, 620px" : "(max-width: 820px) 100vw, 530px"}
                      preload={feature}
                    />
                  </figure>
                  <div className="card-body">
                    <h3>{text.name}</h3>
                    <p>{text.text}</p>
                    <Chips items={project.tests ? [...projectTags, t.tests] : projectTags} />
                    <div className="buttons">
                      <a className="button" href={project.demo} aria-label={`${t.demo}: ${text.name}`}>{t.demo}</a>
                      <a className="button ghost" href={project.code} aria-label={`${t.code}: ${text.name}`}>{t.code}</a>
                    </div>
                  </div>
                </article>
              );
            })}
            <article className="card">
              <h3>{t.pcTitle}</h3>
              <p>{t.pcText}</p>
            </article>
            <article className="card">
              <h3>{t.siteTitle}</h3>
              <p>{t.siteText}</p>
            </article>
          </div>
        </section>

        <section className="wrap sec" id="faehigkeiten">
          <h2>{t.nav.skills}</h2>
          <div className="grid3">
            <div className="card">
              <h3>{t.programming}</h3>
              <Chips items={programming} />
            </div>
            <div className="card">
              <h3>{t.tools}</h3>
              <Chips items={[...tools, t.linux]} />
            </div>
            <div className="card">
              <h3>{t.spoken}</h3>
              <ul className="lines">
                {t.languages.map(([language, level]) => (
                  <li key={language}>
                    {language} <strong>{level}</strong>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="wrap sec" id="kontakt">
          <div className="grid">
            <div className="card">
              <h2>{t.whyTitle}</h2>
              <p>{t.whyText}</p>
            </div>
            <div className="card contact">
              <h2>{t.nav.contact}</h2>
              <p>{t.contactText}</p>
              <p>
                {t.email}: <a href="mailto:hadi.ha.sy@gmail.com"><bdi dir="ltr">hadi.ha.sy@gmail.com</bdi></a>
                <br />
                {t.phone}: <a href="tel:+4915771485339"><bdi dir="ltr">+49 157 71485339</bdi></a>
              </p>
            </div>
          </div>
        </section>
      </main>

      <footer className="foot">
        <div className="wrap">
          <span>Hadi Al Hajali</span>
          <a href="https://github.com/hadihajali">GitHub</a>
        </div>
      </footer>
    </Shell>
  );
}
