import React, { useEffect, useRef, useState } from 'react';
import SITE_DATA from '../data/site.js';

function useReveal(threshold = 0.12) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const node = ref.current;
    if (!node || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (node.getBoundingClientRect().top <= window.innerHeight * 0.9) return;

    setVisible(false);
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setVisible(true);
        observer.unobserve(entry.target);
      }
    }, { threshold });
    observer.observe(node);
    return () => observer.disconnect();
  }, [threshold]);

  return [ref, visible];
}

function Reveal({ children, delay = 0, className = '' }) {
  const [ref, visible] = useReveal();
  return (
    <div
      ref={ref}
      className={`reveal ${visible ? 'is-visible' : ''} ${className}`}
      style={{ '--reveal-delay': `${delay}s` }}
    >
      {children}
    </div>
  );
}

function EmphasizedLine({ children }) {
  const text = String(children || '').trim();
  const splitAt = text.lastIndexOf(' ');
  if (splitAt < 0) return <>{text}</>;
  return <>{text.slice(0, splitAt)} <em>{text.slice(splitAt + 1)}</em></>;
}

function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const links = [
    ['About', '#about'],
    ['Experience', '#experience'],
    SITE_DATA.skills?.length ? ['Skills', '#skills'] : null,
    SITE_DATA.projects?.length ? ['Projects', '#projects'] : null,
  ].filter(Boolean);

  return (
    <nav className={`site-nav ${scrolled ? 'scrolled' : ''}`} aria-label="Primary navigation">
      <a href="#hero" className="nav-brand">{SITE_DATA.brand || SITE_DATA.name}</a>
      <div id="primary-nav-links" className={`nav-links ${mobileOpen ? 'open' : ''}`}>
        {links.map(([label, href]) => (
          <a key={href} href={href} onClick={() => setMobileOpen(false)}>{label}</a>
        ))}
        <a href="/contact" className="nav-cta" onClick={() => setMobileOpen(false)}>
          {SITE_DATA.contact?.ctaLabel || 'Get in Touch'}
        </a>
      </div>
      <div className="nav-actions">
        {SITE_DATA.social?.linkedin && (
          <a
            href={SITE_DATA.social.linkedin}
            className="nav-icon-btn"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn profile"
          >
            <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
              <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.13 1.45-2.13 2.94v5.67H9.37V9h3.41v1.56h.05c.47-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.45C23.2 24 24 23.23 24 22.28V1.72C24 .77 23.2 0 22.22 0z" />
            </svg>
          </a>
        )}
        <button
          className={`nav-hamburger ${mobileOpen ? 'open' : ''}`}
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Menu"
          aria-expanded={mobileOpen}
          aria-controls="primary-nav-links"
        >
          <span /><span /><span />
        </button>
      </div>
    </nav>
  );
}

function IdentityRail() {
  const d = SITE_DATA;
  const proof = (d.stats || []).slice(0, 3);
  const kicker = (d.heroBadges || []).join(' · ');

  return (
    <aside className="identity-rail" aria-label={`${d.name} profile summary`}>
      <div className="rail-person">
        <img
          src="/headshot.svg"
          alt={`Portrait of ${d.name}`}
          width="88"
          height="88"
          loading="eager"
          fetchPriority="high"
        />
        <div>
          <p className="rail-name">{d.name}</p>
          {d.location && <p className="rail-location">{d.location}</p>}
        </div>
      </div>

      <div className="rail-message">
        {kicker && <p className="rail-kicker">{kicker}</p>}
        <h1><EmphasizedLine>{d.tagline}</EmphasizedLine></h1>
        {d.sub && <p className="rail-summary">{d.sub}</p>}
      </div>

      {proof.length > 0 && (
        <div className="rail-proof" aria-label="Career highlights">
          {proof.map((stat) => (
            <div key={`${stat.number}-${stat.label}`}>
              <strong>{stat.number}</strong>
              <span>{stat.label}</span>
            </div>
          ))}
        </div>
      )}

      <div className="rail-bottom">
        <p className="availability"><span /> Open to conversations</p>
        <div className="rail-actions">
          <a href="/contact" className="primary-link">
            {d.contact?.ctaLabel || 'Get in Touch'} <span>→</span>
          </a>
          <a href="#experience" className="quiet-link">Selected work</a>
        </div>
      </div>
    </aside>
  );
}

function Authority() {
  const d = SITE_DATA;
  const signals = d.stats || [];
  const journey = (d.heroBadges || []).slice(0, 3);

  return (
    <section className="story-section authority-section" aria-labelledby="authority-title">
      <Reveal>
        <p className="section-index">01 / Recruiter brief</p>
        <h2 id="authority-title">{d.aboutHeading || 'A quick read on what I do.'}</h2>
        <p className="section-lede">{d.about?.[0] || d.sub}</p>
      </Reveal>
      {journey.length > 0 && (
        <Reveal delay={0.08}>
          <div className="authority-line">
            {journey.map((item, index) => (
              <React.Fragment key={item}>
                {index > 0 && <i aria-hidden="true">→</i>}
                <span>{item}</span>
              </React.Fragment>
            ))}
          </div>
        </Reveal>
      )}
      {signals.length > 0 && (
        <div className="authority-grid">
          {signals.map((signal, index) => (
            <Reveal key={`${signal.number}-${signal.label}`} delay={0.05 + index * 0.04}>
              <article className="authority-card">
                <strong>{signal.number}</strong>
                <span>{signal.label}</span>
                <small>Verified profile highlight</small>
              </article>
            </Reveal>
          ))}
        </div>
      )}
    </section>
  );
}

function SelectedImpact() {
  const roles = (SITE_DATA.experience || []).slice(0, 3);
  if (!roles.length) return null;

  return (
    <section className="story-section selected-work" aria-labelledby="impact-title">
      <Reveal>
        <p className="section-index">02 / Selected impact</p>
        <h2 id="impact-title">The work behind the trajectory.</h2>
      </Reveal>
      <div className="work-list">
        {roles.map((job, index) => {
          const highlight = job.categories?.[0]?.items?.[0] || job.summary;
          return (
            <Reveal key={`${job.company}-${job.dates}`} delay={index * 0.05}>
              <a className="work-row" href="#experience">
                <span className="work-number">{String(index + 1).padStart(2, '0')}</span>
                <div className="work-copy">
                  <p>{job.company} · {job.dates}</p>
                  <h3>{job.role}</h3>
                  <span>{job.summary}</span>
                </div>
                <div className="work-outcome">
                  <small>Selected result</small>
                  <strong>{highlight}</strong>
                  <i aria-hidden="true">↓</i>
                </div>
              </a>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}

function About() {
  const d = SITE_DATA;
  const paragraphs = d.about || [];
  const careerPath = (d.experience || []).slice().reverse().map((job) => job.company);

  return (
    <section id="about" className="story-section origin-section" aria-labelledby="about-title">
      <Reveal>
        <p className="section-index light">03 / How I operate</p>
        <blockquote id="about-title">“{d.tagline}”</blockquote>
      </Reveal>
      {paragraphs.length > 0 && (
        <Reveal delay={0.08}>
          <div className="origin-grid">
            {paragraphs.slice(0, 3).map((paragraph, index) => <p key={index}>{paragraph}</p>)}
          </div>
        </Reveal>
      )}
      {careerPath.length > 0 && (
        <Reveal delay={0.12}>
          <div className="origin-path" aria-label="Career progression">
            {careerPath.map((company, index) => (
              <React.Fragment key={`${company}-${index}`}>
                {index > 0 && <i aria-hidden="true">→</i>}
                <span>{company}</span>
              </React.Fragment>
            ))}
          </div>
        </Reveal>
      )}
    </section>
  );
}

function Experience() {
  const roles = SITE_DATA.experience || [];
  if (!roles.length) return null;

  return (
    <section id="experience" className="story-section experience-section" aria-labelledby="experience-title">
      <Reveal>
        <p className="section-index">04 / Career depth</p>
        <h2 id="experience-title">Experience, scope, and outcomes.</h2>
        <p className="section-lede narrow">A chronological view of the roles, responsibilities, and results behind the profile.</p>
      </Reveal>
      <div className="experience-list">
        {roles.map((job, index) => (
          <Reveal key={`${job.company}-${job.dates}`} delay={index * 0.035}>
            <article className="experience-row">
              <div className="experience-dates">{job.dates}</div>
              <div>
                <p>{job.company}</p>
                <h3>{job.role}</h3>
                <span>{job.summary}</span>
              </div>
              <span className="experience-index">{String(index + 1).padStart(2, '0')}</span>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function Credentials() {
  const skills = SITE_DATA.skills || [];
  const certifications = SITE_DATA.certifications || [];
  if (!skills.length && !certifications.length) return null;

  return (
    <section id="skills" className="story-section credentials-section" aria-labelledby="credentials-title">
      <Reveal>
        <p className="section-index">05 / Capabilities</p>
        <h2 id="credentials-title">What I bring to the work.</h2>
      </Reveal>
      {skills.length > 0 && (
        <div className="capability-grid">
          {skills.map((skill, index) => (
            <Reveal key={skill.title} delay={index * 0.035}>
              <article>
                <span>{String(index + 1).padStart(2, '0')}</span>
                <h3>{skill.title}</h3>
                <p>{skill.desc}</p>
                <div>{(skill.tags || []).map((tag) => <small key={tag}>{tag}</small>)}</div>
              </article>
            </Reveal>
          ))}
        </div>
      )}
      {certifications.length > 0 && (
        <Reveal delay={0.08}>
          <div className="certification-band">
            <strong>{SITE_DATA.certHeading || 'Certifications'}</strong>
            <div>{certifications.map((cert) => <span key={cert}>{cert}</span>)}</div>
          </div>
        </Reveal>
      )}
    </section>
  );
}

function Projects() {
  const projects = SITE_DATA.projects || [];
  if (!projects.length) return null;

  return (
    <section id="projects" className="story-section projects-section" aria-labelledby="projects-title">
      <Reveal>
        <p className="section-index">06 / Beyond the role</p>
        <h2 id="projects-title">Projects, writing, and ideas in motion.</h2>
      </Reveal>
      <div className="project-list">
        {projects.map((project, index) => (
          <Reveal key={project.title} delay={index * 0.04}>
            <a href={project.link} target="_blank" rel="noopener noreferrer" className="project-row">
              <span>{String(index + 1).padStart(2, '0')}</span>
              <div><small>{project.type}</small><h3>{project.title}</h3></div>
              <p>{project.desc}</p>
              <i aria-hidden="true">↗</i>
            </a>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function Contact() {
  const d = SITE_DATA;
  const c = d.contact || {};
  const s = d.social || {};

  return (
    <section id="contact" className="story-section contact-section" aria-labelledby="contact-title">
      <Reveal>
        <p className="section-index light">07 / Start a conversation</p>
        <h2 id="contact-title">{c.heading || `Talk to ${d.name}`}</h2>
        {c.sub && <p>{c.sub}</p>}
        <div className="contact-actions">
          <a href="/contact" className="primary-link light-button">
            {c.ctaLabel || 'Get in Touch'} <span>→</span>
          </a>
          {s.email && <a href={`mailto:${s.email}`} className="contact-email">{s.email}</a>}
          {s.linkedin && <a href={s.linkedin} target="_blank" rel="noopener noreferrer" className="contact-email">LinkedIn ↗</a>}
        </div>
      </Reveal>
    </section>
  );
}

function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="site-footer">
      <span>© {year} {SITE_DATA.name} · {SITE_DATA.brand || SITE_DATA.name}</span>
      <div>
        <a href="/llms.txt">llms.txt</a>
        <a href="https://github.com/aroramit17/linkedin-to-site" target="_blank" rel="noopener noreferrer">
          LinkedIn → Site template
        </a>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <>
      <Nav />
      <main id="hero" className="editorial-home">
        <IdentityRail />
        <div className="story-column">
          <Authority />
          <SelectedImpact />
          <About />
          <Experience />
          <Credentials />
          <Projects />
          <Contact />
          <Footer />
        </div>
      </main>
    </>
  );
}
