import { useEffect, useState } from 'react'
import {
  FaGithub, FaLinkedin, FaEnvelope, FaPhone, FaMapMarkerAlt, FaDownload,
  FaExternalLinkAlt, FaBars, FaTimes, FaArrowUp, FaAward,
} from 'react-icons/fa'
import {
  profile, stats, about, facts, skillGroups, concepts, projects,
  education, certificates, experience, goals,
} from './data.js'

const sections = [
  ['about', 'About'],
  ['skills', 'Skills'],
  ['projects', 'Projects'],
  ['education', 'Education'],
  ['experience', 'Experience'],
  ['goals', 'Goals'],
  ['contact', 'Contact'],
]

/** Tracks which section is in view, for nav highlighting. */
function useActiveSection(ids) {
  const [active, setActive] = useState(ids[0])
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => e.isIntersecting && setActive(e.target.id))
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    ids.forEach((id) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [ids])
  return active
}

/** Adds the `visible` class to .reveal elements as they scroll into view. */
function useReveal() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('visible')
            observer.unobserve(e.target)
          }
        }),
      { threshold: 0.12 },
    )
    document.querySelectorAll('.reveal').forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])
}

function Nav({ active }) {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`nav ${scrolled ? 'nav--scrolled' : ''}`}>
      <div className="container nav__inner">
        <a href="#top" className="nav__brand" aria-label="Back to top">
          <span className="nav__logo">LM</span>
          <span className="nav__name">{profile.shortName}</span>
        </a>
        <nav className={`nav__links ${open ? 'is-open' : ''}`} aria-label="Primary">
          {sections.map(([id, label]) => (
            <a
              key={id}
              href={`#${id}`}
              className={active === id ? 'is-active' : ''}
              onClick={() => setOpen(false)}
            >
              {label}
            </a>
          ))}
          <a className="btn btn--small" href={profile.cv} download onClick={() => setOpen(false)}>
            <FaDownload aria-hidden="true" /> CV
          </a>
        </nav>
        <button
          className="nav__toggle"
          onClick={() => setOpen((o) => !o)}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
        >
          {open ? <FaTimes /> : <FaBars />}
        </button>
      </div>
    </header>
  )
}

function Hero() {
  return (
    <section className="hero" id="top">
      <div className="container hero__grid">
        <div className="hero__text">
          <p className="eyebrow">
            <span className="dot" /> Open to junior developer roles
          </p>
          <h1>
            Hi, I'm <span className="grad">{profile.shortName}</span>.
          </h1>
          <p className="hero__role">{profile.title}</p>
          <p className="hero__tagline mono">{profile.tagline}</p>
          <p className="hero__lead">
            I build clean, reliable backend services with Java, Spring Boot and Python, and I'm
            ready to bring a hospitality-honed work ethic into a development team.
          </p>
          <div className="hero__cta">
            <a className="btn" href={profile.cv} download>
              <FaDownload aria-hidden="true" /> Download CV
            </a>
            <a className="btn btn--ghost" href="#projects">
              View projects
            </a>
          </div>
          <div className="socials">
            <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
              <FaGithub />
            </a>
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
              <FaLinkedin />
            </a>
            <a href={`mailto:${profile.email}`} aria-label="Email">
              <FaEnvelope />
            </a>
            <span className="socials__loc">
              <FaMapMarkerAlt aria-hidden="true" /> {profile.location}
            </span>
          </div>
        </div>
        <div className="hero__visual">
          <div className="photo">
            <img src="./profile.png" alt={`Portrait of ${profile.name}`} />
          </div>
          <div className="floating floating--a mono">@SpringBootApplication</div>
          <div className="floating floating--b mono">GET /api/hire-me → 200 OK</div>
        </div>
      </div>
      <div className="container">
        <dl className="stats">
          {stats.map((s) => (
            <div key={s.label} className="stats__item">
              <dt>{s.value}</dt>
              <dd>{s.label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}

function SectionHead({ kicker, title, children }) {
  return (
    <div className="section__head reveal">
      <p className="kicker">{kicker}</p>
      <h2>{title}</h2>
      {children && <p className="section__sub">{children}</p>}
    </div>
  )
}

function About() {
  return (
    <section className="section" id="about">
      <div className="container">
        <SectionHead kicker="01 · About" title="A backend developer in the making" />
        <div className="about reveal">
          <div className="about__text">
            {about.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <aside className="card facts">
            <h3>Quick facts</h3>
            <dl>
              {facts.map(([k, v]) => (
                <div key={k}>
                  <dt>{k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>
          </aside>
        </div>
      </div>
    </section>
  )
}

function Skills() {
  return (
    <section className="section section--alt" id="skills">
      <div className="container">
        <SectionHead kicker="02 · Skills" title="Tools I work with">
          A backend-focused toolkit, backed by full-stack experience across the MERN stack.
        </SectionHead>
        <div className="skills">
          {skillGroups.map((g) => (
            <div key={g.title} className="card skills__group reveal">
              <h3>{g.title}</h3>
              <ul>
                {g.items.map(({ name, icon: Icon }) => (
                  <li key={name} className="chip chip--icon">
                    <Icon aria-hidden="true" /> {name}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="concepts reveal">
          <h3>Concepts</h3>
          <ul>
            {concepts.map((c) => (
              <li key={c} className="chip">
                {c}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

function Projects() {
  return (
    <section className="section" id="projects">
      <div className="container">
        <SectionHead kicker="03 · Projects" title="Things I've built">
          Real code on GitHub, from full-stack MERN apps to Java and SQL projects.
        </SectionHead>
        <div className="projects">
          {projects.map((p) => (
            <article
              key={p.title}
              className={`card project reveal ${p.featured ? 'project--featured' : ''}`}
            >
              <div className="project__top">
                <span className={`badge ${p.status === 'In progress' ? 'badge--live' : ''}`}>
                  {p.status}
                </span>
                {p.featured && <span className="badge badge--star">Featured</span>}
              </div>
              <h3>{p.title}</h3>
              <p className="project__sub">{p.subtitle}</p>
              <p>{p.description}</p>
              <ul className="project__points">
                {p.points.map((pt) => (
                  <li key={pt}>{pt}</li>
                ))}
              </ul>
              <ul className="tags">
                {p.tech.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
              {p.link && (
                <a
                  className="project__link"
                  href={p.link}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <FaGithub aria-hidden="true" /> View on GitHub{' '}
                  <FaExternalLinkAlt aria-hidden="true" className="ext" />
                </a>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function Education() {
  return (
    <section className="section section--alt" id="education">
      <div className="container">
        <SectionHead kicker="04 · Education" title="Learning path & certificates" />
        <div className="two-col">
          <ol className="timeline">
            {education.map((e) => (
              <li key={e.title} className="timeline__item reveal">
                <span className="timeline__dot" />
                <p className="timeline__period mono">{e.period}</p>
                <h3>{e.title}</h3>
                <p className="timeline__org">{e.org}</p>
                <p className={`status ${e.status === 'In progress' ? 'status--live' : ''}`}>
                  {e.status}
                </p>
                {e.detail && <p className="timeline__detail">{e.detail}</p>}
              </li>
            ))}
          </ol>
          <div className="certs">
            <h3 className="certs__title">Certificates</h3>
            {certificates.map((c) => (
              <div key={c.title} className="card cert reveal">
                <FaAward className="cert__icon" aria-hidden="true" />
                <div>
                  <h4>{c.title}</h4>
                  <p className="cert__issuer">{c.issuer}</p>
                  <p className="cert__meta mono">
                    {c.date} · {c.id}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function Experience() {
  return (
    <section className="section" id="experience">
      <div className="container">
        <SectionHead kicker="05 · Experience" title="Work history">
          Hospitality taught me service, pace and teamwork, which are skills that carry straight
          into software teams.
        </SectionHead>
        <ol className="timeline timeline--narrow">
          {experience.map((x) => (
            <li key={x.role + x.company} className="timeline__item reveal">
              <span className="timeline__dot" />
              <p className="timeline__period mono">{x.period}</p>
              <h3>{x.role}</h3>
              <p className="timeline__org">{x.company}</p>
              <ul className="project__points">
                {x.points.map((pt) => (
                  <li key={pt}>{pt}</li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

function Goals() {
  return (
    <section className="section section--alt" id="goals">
      <div className="container">
        <SectionHead kicker="06 · Career goals" title="What I'm looking for">
          {goals.intro}
        </SectionHead>
        <div className="goals">
          {goals.looking.map((g) => (
            <div key={g.title} className="card goal reveal">
              <h3>{g.title}</h3>
              <p>{g.text}</p>
            </div>
          ))}
        </div>
        <div className="values reveal">
          <h3>What I value</h3>
          <ul>
            {goals.values.map((v) => (
              <li key={v} className="chip">
                {v}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

function Contact() {
  return (
    <section className="section contact" id="contact">
      <div className="container">
        <div className="contact__card reveal">
          <p className="kicker kicker--light">07 · Contact</p>
          <h2>Let's work together</h2>
          <p>
            I'm open to junior backend developer roles and collaborations. The quickest way to
            reach me is by email.
          </p>
          <div className="contact__actions">
            <a className="btn btn--light" href={`mailto:${profile.email}`}>
              <FaEnvelope aria-hidden="true" /> {profile.email}
            </a>
            <a className="btn btn--outline-light" href={profile.cv} download>
              <FaDownload aria-hidden="true" /> Download CV
            </a>
          </div>
          <ul className="contact__list">
            <li>
              <FaPhone aria-hidden="true" /> <a href={profile.phoneHref}>{profile.phone}</a>
            </li>
            <li>
              <FaMapMarkerAlt aria-hidden="true" /> {profile.location}
            </li>
            <li>
              <FaGithub aria-hidden="true" />{' '}
              <a href={profile.github} target="_blank" rel="noopener noreferrer">
                github.com/Lungelo9723
              </a>
            </li>
            <li>
              <FaLinkedin aria-hidden="true" />{' '}
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">
                LinkedIn profile
              </a>
            </li>
          </ul>
        </div>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <p>© {new Date().getFullYear()} {profile.name}. Built with React &amp; Vite.</p>
        <a href="#top" className="footer__top">
          Back to top <FaArrowUp aria-hidden="true" />
        </a>
      </div>
    </footer>
  )
}

export default function App() {
  const active = useActiveSection(sections.map(([id]) => id))
  useReveal()
  return (
    <>
      <Nav active={active} />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Education />
        <Experience />
        <Goals />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
