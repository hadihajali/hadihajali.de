import Image from "next/image";
import { projects, type Project } from "./projects";
import { ThemeToggle } from "./theme-toggle";

const programming = ["Python", "Java", "HTML/CSS", "JavaScript", "TypeScript", "Next.js", "Tailwind CSS"];
const tools = ["Git", "Visual Studio Code", "Vercel", "WordPress", "Microsoft Office", "Windows 10/11", "Linux (Grundkenntnisse)"];
const languages = [
  ["Arabisch", "Muttersprache"],
  ["Deutsch", "Verhandlungssicher"],
  ["Englisch", "Gut (B2)"],
];

function Chips({ items }: { items: string[] }) {
  return (
    <ul className="chips">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

function ProjectCard({ project, feature }: { project: Project; feature: boolean }) {
  return (
    <article className={feature ? "card feature" : "card"}>
      <figure>
        <Image
          src={project.image}
          alt={project.alt}
          width={1280}
          height={800}
          sizes={feature ? "(max-width: 820px) 100vw, 620px" : "(max-width: 820px) 100vw, 530px"}
          preload={feature}
        />
      </figure>
      <div className="card-body">
        <h3>{project.name}</h3>
        <p>{project.text}</p>
        <Chips items={project.tags} />
        <div className="buttons">
          <a className="button" href={project.demo} aria-label={`Demo von ${project.name} öffnen`}>
            Demo öffnen
          </a>
          <a className="button ghost" href={project.code} aria-label={`Code von ${project.name} auf GitHub`}>
            Code auf GitHub
          </a>
        </div>
      </div>
    </article>
  );
}

export default function Home() {
  return (
    <>
      <header className="nav">
        <div className="wrap">
          <a className="brand" href="#start">Hadi Al Hajali</a>
          <nav aria-label="Hauptnavigation">
            <a href="#projekte">Projekte</a>
            <a href="#faehigkeiten">Fähigkeiten</a>
            <a href="#kontakt">Kontakt</a>
          </nav>
          <ThemeToggle />
        </div>
      </header>

      <main>
        <section className="wrap hero" id="start">
          <div>
            <h1>Hallo, ich bin Hadi.</h1>
            <p>
              Ich komme aus Düsseldorf und möchte Fachinformatiker für Systemintegration oder Anwendungsentwicklung
              werden. Ich habe über 15 PCs geplant, gebaut und eingerichtet, einen eigenen Server betrieben und mehrere
              Web-Apps entwickelt.
            </p>
            <div className="buttons">
              <a className="button" href="#projekte">Projekte ansehen</a>
              <a className="button ghost" href="#kontakt">Kontakt</a>
            </div>
          </div>
          <Image className="portrait" src="/images/hadi.jpg" alt="Porträt von Hadi Al Hajali" width={440} height={440} preload />
        </section>

        <section className="wrap sec" id="projekte">
          <h2>Projekte</h2>
          <div className="grid">
            {projects.map((project, index) => (
              <ProjectCard key={project.name} project={project} feature={index === 0} />
            ))}
            <article className="card">
              <h3>PC-Bau und Server</h3>
              <p>
                Über 15 PCs für Gaming und Office geplant, zusammengebaut und eingerichtet, inklusive Fehleranalyse
                (Hardware, Temperatur, Treiber) und BIOS-Optimierung. Außerdem einen eigenen Gameserver für eine private
                Gruppe eingerichtet und betrieben (Plugins, Konfiguration).
              </p>
            </article>
            <article className="card">
              <h3>Diese Website</h3>
              <p>
                Umgesetzt mit Next.js und TypeScript, gehostet auf Vercel mit eigener Domain. Die erste Version lief mit
                WordPress.
              </p>
            </article>
          </div>
        </section>

        <section className="wrap sec" id="faehigkeiten">
          <h2>Fähigkeiten</h2>
          <div className="grid3">
            <div className="card">
              <h3>Programmierung</h3>
              <Chips items={programming} />
            </div>
            <div className="card">
              <h3>Tools und Systeme</h3>
              <Chips items={tools} />
            </div>
            <div className="card">
              <h3>Sprachen</h3>
              <ul className="lines">
                {languages.map(([language, level]) => (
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
              <h2>Warum ich?</h2>
              <p>
                Ich lerne am liebsten an eigenen Projekten und arbeite mich schnell in neue Themen ein. Ich bin
                zuverlässig und hole nebenbei mein Abitur nach.
              </p>
            </div>
            <div className="card contact">
              <h2>Kontakt</h2>
              <p>Sie suchen einen motivierten Auszubildenden? Ich freue mich über Ihre Nachricht.</p>
              <p>
                E-Mail: <a href="mailto:hadi.ha.sy@gmail.com">hadi.ha.sy@gmail.com</a>
                <br />
                Telefon: <a href="tel:+4915771485339">+49 157 71485339</a>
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
    </>
  );
}
