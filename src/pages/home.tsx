import { ExternalLink } from "lucide-react";

const skills = [
  {
    area: "Technical sales",
    detail:
      "API product demos, technical qualification, objection handling, translating engineering capabilities into buyer value.",
  },
  {
    area: "Account management",
    detail:
      "Enterprise portfolios under NDA, billing optimization, renewals, upsells and account reviews.",
  },
  {
    area: "Partner work",
    detail:
      "Integration scoping and requirements translation between partner companies and engineering teams.",
  },
  {
    area: "Operations",
    detail:
      "Fleet dispatch, real-time scheduling, load tracking, on-time performance, supervising teams of 15+ agents.",
  },
  {
    area: "Implementation",
    detail:
      "Cloud phone systems (UCaaS): call flows, IVR, provisioning, number porting and go-live cutovers.",
  },
  {
    area: "Technology",
    detail:
      "TypeScript, React, Python, REST APIs, browser automation, Docker and cloud infrastructure.",
  },
];

const timeline = [
  { year: "2013", label: "Retail & digital", note: "Electronics retail, SEO and content" },
  { year: "2020", label: "Operations", note: "US fleet dispatch, dispatcher to supervisor" },
  { year: "2023", label: "Technical sales", note: "API sales, accounts, CRM integrations" },
  { year: "2026", label: "Comms & freight", note: "UCaaS implementation, freight tracking" },
];

const projects = [
  {
    name: "GoVantazh",
    url: "https://govantazh.com",
    description:
      "Cargo management platform for freight brokers and carriers. Parses load offers from email, matches them to available drivers, and handles dispatch and driver updates through Telegram.",
    tech: ["React", "TypeScript", "Python", "Docker"],
  },
  {
    name: "ViaTex",
    url: "https://viatex.com.ua",
    description:
      "Online store for a Ukrainian sock manufacturer. Catalog synced automatically from the producer's photo library, checkout with Nova Poshta delivery, admin panel for orders.",
    tech: ["React", "TypeScript", "SQLite", "Nova Poshta API"],
  },
];

const languages = [
  { name: "English", level: "business fluent" },
  { name: "Ukrainian", level: "native" },
  { name: "Russian", level: "native" },
];

function SectionDivider({ label }: { label: string }) {
  return (
    <div className="mb-4 flex items-center gap-3">
      <span className="font-mono text-xs uppercase tracking-widest text-text-muted">
        {label}
      </span>
      <div className="h-px flex-1 border-t border-dashed border-border" />
    </div>
  );
}

export default function Home() {
  return (
    <>
      <section className="mb-16">
        <h1
          className="font-mono text-3xl font-bold tracking-wider text-text-primary lg:text-4xl"
          style={{ textShadow: "0 0 8px rgba(74, 222, 128, 0.5)" }}
        >
          {">"} SeMmy_
        </h1>
        <p className="mt-2 font-mono text-sm uppercase tracking-widest text-text-muted">
          technical sales :: operations :: builder
        </p>
        <p className="mt-6 max-w-lg text-sm leading-relaxed text-text-body">
          3 years in technical sales, built on years of fleet operations,
          retail and digital work. I translate
          complex technical products into buyer language, manage enterprise
          accounts, and connect partners with engineering teams. I also
          build and run my own software products end to end.
        </p>
      </section>

      <section className="mb-16">
        <SectionDivider label="skills" />
        <div className="grid gap-3 sm:grid-cols-2">
          {skills.map(({ area, detail }) => (
            <div key={area} className="border border-dashed border-border p-4">
              <h3 className="mb-2 font-mono text-sm font-bold uppercase tracking-wider text-text-primary">
                {area}
              </h3>
              <p className="text-sm leading-relaxed text-text-body">{detail}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mb-16">
        <SectionDivider label="path" />
        <div className="grid gap-4 sm:grid-cols-4">
          {timeline.map(({ year, label, note }) => (
            <div key={year}>
              <p className="font-mono text-sm font-bold text-text-primary">{year}</p>
              <p className="mt-1 font-mono text-xs uppercase tracking-wider text-text-secondary">
                {label}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-text-body">{note}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mb-16">
        <SectionDivider label="projects" />
        <div className="grid gap-4">
          {projects.map(({ name, url, description, tech }) => (
            <a
              key={name}
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className="group block border border-dashed border-border p-5 transition-all duration-150 hover:border-border-accent hover:shadow-[0_0_12px_rgba(74,222,128,0.15)]"
            >
              <div className="mb-2 flex items-center gap-2">
                <span className="font-mono text-sm text-text-muted">{">"}</span>
                <h3 className="font-mono text-sm font-bold uppercase tracking-wider text-text-primary">
                  {name}
                </h3>
                <span className="ml-auto inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-text-secondary">
                  {url.replace("https://", "")}
                  <ExternalLink className="h-2.5 w-2.5" />
                </span>
              </div>
              <p className="mb-3 text-sm leading-relaxed text-text-body">{description}</p>
              <div className="flex flex-wrap gap-1.5">
                {tech.map((tag) => (
                  <span
                    key={tag}
                    className="border border-border px-1.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-text-muted"
                  >
                    [{tag}]
                  </span>
                ))}
              </div>
            </a>
          ))}
        </div>
      </section>

      <section className="mb-16">
        <SectionDivider label="languages" />
        <div className="flex flex-wrap gap-x-8 gap-y-2">
          {languages.map(({ name, level }) => (
            <p key={name} className="text-sm text-text-body">
              <span className="font-mono font-bold text-text-primary">{name}</span>{" "}
              <span className="text-text-muted">· {level}</span>
            </p>
          ))}
        </div>
      </section>
    </>
  );
}
