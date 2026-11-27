import HeroFrame from "@/components/HeroFrame";
import ProjectGrid from "@/components/ProjectGrid";
import Social from "@/components/Social";
import { ArrowIcon, ChevronIcon, MailIcon } from "@/components/Icons";
import {
  siteUrl,
  profile,
  metrics,
  projects,
  research,
  skills,
  uiuxCareer,
  frontendCareer,
  repos,
} from "@/data/content";

// Structured data: tells search engines and AI tools who this page is about,
// and links the site to the same person's LinkedIn, GitHub and X profiles.
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  url: siteUrl,
  mainEntity: {
    "@type": "Person",
    "@id": `${siteUrl}/#person`,
    name: profile.name,
    url: siteUrl,
    description: profile.summary,
    jobTitle: profile.roles,
    email: `mailto:${profile.email}`,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Bengaluru",
      addressRegion: "Karnataka",
      addressCountry: "IN",
    },
    sameAs: Object.values(profile.links),
    knowsAbout: skills.flatMap((g) => g.items),
    alumniOf: [
      { "@type": "CollegeOrUniversity", name: "Shri Venkateshwara University" },
      { "@type": "CollegeOrUniversity", name: "Veer Bahadur Singh Purvanchal University" },
    ],
  },
};

function Header({ label, title, desc, marker }: { label: string; title: string; desc?: string; marker?: string }) {
  const text = (
    <div className="section-text">
      <p className="label">{label}</p>
      <h2>{title}</h2>
      {desc && <p>{desc}</p>}
    </div>
  );
  return (
    <div className="section-header">
      {marker ? (
        <div className="with-marker">
          <div className="marker"><span className="tile" aria-hidden="true">{marker}</span></div>
          {text}
        </div>
      ) : (
        <div>
          <p className="label">{label}</p>
          <h2>{title}</h2>
          {desc && <p>{desc}</p>}
        </div>
      )}
    </div>
  );
}

function Collapse({ id, label, title, children }: { id?: string; label: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} className="panel">
      <details className="collapse">
        <summary>
          <Header label={label} title={title} />
          <span className="chev" aria-hidden="true"><ChevronIcon /></span>
        </summary>
        {children}
      </details>
    </section>
  );
}

function Timeline({ items }: { items: { when: string; what: string; where: string }[] }) {
  return (
    <ol className="timeline">
      {items.map((t) => (
        <li key={t.what + t.when}>
          <span className="when">{t.when}</span>
          <span className="what">{t.what}</span>
          <span className="where-at">{t.where}</span>
        </li>
      ))}
    </ol>
  );
}

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <a className="skip" href="#work">Skip to work</a>

      <header className="site-header">
        <div className="container">
          <div className="bar">
            <a href="#top" className="brand" aria-label="Shifali Gwal home">
              <span className="logo">SG</span>
              <span className="wordmark">
                <span className="name">Shifali</span>
                <span className="label">Frontend &amp; UI/UX</span>
              </span>
            </a>
            <nav aria-label="Primary">
              <ul className="nav-links">
                <li><a className="nav-link" href="#work">Work</a></li>
                <li><a className="nav-link" href="#about">About</a></li>
                <li><a className="nav-link" href="#skills">Skills</a></li>
                <li><a className="nav-link" href="#contact">Contact</a></li>
              </ul>
            </nav>
            <div className="nav-end nav-hidden-sm">
              <a className="button small" href={`mailto:${profile.email}`}>Hire me</a>
            </div>
          </div>
        </div>
      </header>

      <main id="top" className="container">
        <section className="hero">
          <div className="hero-content">
            <p className="eyebrow label">{profile.status}</p>
            <h1>{profile.name}</h1>
            <p className="tagline">
              {profile.roles[0]} <em>&amp;</em> {profile.roles[1]}
            </p>
            <p className="description">{profile.intro}</p>
            <div className="actions">
              <a className="button primary with-icon" href="#work">
                <span className="icon-dot"><ArrowIcon /></span>
                See my work
              </a>
              <a className="button secondary" href={`mailto:${profile.email}`}>Email me</a>
            </div>
            <div className="social-wrap"><Social /></div>
          </div>
          <HeroFrame />
        </section>

        <section className="panel" >
          <Header label="Results" title="Results in numbers" marker="01" />
          <ul className="stats">
            {metrics.map((m) => (
              <li key={m.label} className="stat">
                <strong>{m.value}</strong>
                <span>{m.label}</span>
                <small>{m.note}</small>
              </li>
            ))}
          </ul>
        </section>

        <section id="work" className="panel">
          <Header label="Projects" title="Selected work" desc="Design and engineering projects, newest first." marker="02" />
          <ProjectGrid projects={projects} />
        </section>

        <section id="about" className="panel">
          <Header label="About" title="About" marker="03" />
          <div className="about-body">
            {profile.about.map((t) => <p key={t}>{t}</p>)}
          </div>
        </section>

        <section id="skills" className="panel">
          <Header label="Toolbox" title="Skills" marker="04" />
          <div className="skills">
            {skills.map((g) => (
              <div key={g.group} className="skill-group">
                <h3>{g.group}</h3>
                <ul className="tags">
                  {g.items.map((i) => <li key={i} className="tag">{i}</li>)}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <Collapse id="research" label="Research" title="Research">
          <article className="research">
            <p className="label">{research.context}</p>
            <h3>{research.title}</h3>
            <p>{research.summary}</p>
            <dl>
              {research.facts.map(([k, v]) => (
                <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
              ))}
            </dl>
            <ul className="tags" aria-label="Tools">
              {research.stack.map((s) => <li key={s} className="tag">{s}</li>)}
            </ul>
          </article>
        </Collapse>

        <Collapse label="Career" title="UI/UX career"><Timeline items={uiuxCareer} /></Collapse>
        <Collapse label="Career" title="Frontend career"><Timeline items={frontendCareer} /></Collapse>

        <Collapse label="Open source" title="On GitHub">
          <ul className="repos">
            {repos.map((r) => (
              <li key={r.name}>
                <a href={`${profile.links.github}/${r.name}`} target="_blank" rel="noreferrer">{r.name}</a>
                <span>{r.note}</span>
              </li>
            ))}
          </ul>
        </Collapse>

        <section id="contact" className="panel contact">
          <p className="label section-label">Contact</p>
          <h2>Let&rsquo;s work together</h2>
          <p>I&rsquo;m open to {profile.openTo.join(", ")} roles, hybrid or remote.</p>
          <div className="actions">
            <a className="button primary with-icon" href={`mailto:${profile.email}`}>
              <span className="icon-dot"><MailIcon /></span>
              {profile.email}
            </a>
            <a className="button secondary" href={profile.links.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
            <a className="button secondary" href={profile.links.github} target="_blank" rel="noreferrer">GitHub</a>
            <a className="button secondary" href={profile.links.x} target="_blank" rel="noreferrer">X</a>
          </div>
        </section>
      </main>

      <footer className="site-footer container">
        <div className="footer-inner">
          <div className="footer-panel">
            <p className="copyright">© {new Date().getFullYear()} {profile.name}. Designed and built with Next.js.</p>
          </div>
          <div className="footer-panel center"><Social /></div>
        </div>
      </footer>
    </>
  );
}
