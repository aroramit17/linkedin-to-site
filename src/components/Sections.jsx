import React, { useState, useEffect, useRef } from 'react';
import SITE_DATA from '../data/site.js';

// ─── Reveal on scroll hook ───
// Starts visible so SSR renders content opaque and bots see it. After hydration,
// if the element is below the fold we hide it and fade it back in when scrolled
// into view. Above-the-fold elements simply stay visible with no animation.
function useReveal(threshold = 0.15) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(true);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const belowFold = rect.top > window.innerHeight * 0.85;
    if (!belowFold) return;
    setVisible(false);
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setVisible(true); obs.unobserve(el); }
    }, { threshold });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return [ref, visible];
}

function Reveal({ children, delay = 0, className = '' }) {
  const [ref, vis] = useReveal();
  return (
    <div ref={ref} className={className} style={{
      opacity: vis ? 1 : 0,
      transform: vis ? 'translateY(0)' : 'translateY(32px)',
      transition: `opacity 0.7s ease ${delay}s, transform 0.7s ease ${delay}s`
    }}>{children}</div>
  );
}

// ─── Navigation ───
function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  useEffect(() => {
    const MIN_BLUR = 10;
    const MAX_BLUR = 30;
    const RANGE = 240;
    let target = MIN_BLUR;
    let current = MIN_BLUR;
    let raf = 0;
    const tick = () => {
      current += (target - current) * 0.1;
      document.documentElement.style.setProperty('--nav-blur', current.toFixed(2) + 'px');
      if (Math.abs(target - current) > 0.05) {
        raf = requestAnimationFrame(tick);
      } else {
        raf = 0;
      }
    };
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 40);
      const t = Math.min(1, y / RANGE);
      target = MIN_BLUR + (MAX_BLUR - MIN_BLUR) * t;
      if (!raf) raf = requestAnimationFrame(tick);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);
  // Only in-page sections that actually render (skip any whose data is empty).
  const links = [
    ['About', '#about'],
    ['Experience', '#experience'],
    ['Skills', '#skills'],
    SITE_DATA.projects?.length ? ['Projects', '#projects'] : null,
  ].filter(Boolean);
  const ctaLabel = SITE_DATA.contact?.ctaLabel || 'Get in Touch';
  return (
    <nav className={`site-nav ${scrolled ? 'scrolled' : ''}`}>
      <a href="#hero" className="nav-brand">{SITE_DATA.brand || SITE_DATA.name}</a>
      <div className={`nav-links ${mobileOpen ? 'open' : ''}`}>
        {links.map(([label, href]) => (
          <a key={href} href={href} onClick={() => setMobileOpen(false)}>{label}</a>
        ))}
        <a href="/contact" className="nav-cta" onClick={() => setMobileOpen(false)}>{ctaLabel}</a>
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
        <button className={`nav-hamburger ${mobileOpen ? 'open' : ''}`} onClick={() => setMobileOpen(!mobileOpen)} aria-label="Menu">
          <span /><span /><span />
        </button>
      </div>
    </nav>
  );
}

function IconSparkle(props) {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3z" />
    </svg>
  );
}
function IconMapPin(props) {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <path d="M12 22s-7-7.5-7-13a7 7 0 1 1 14 0c0 5.5-7 13-7 13z" />
      <circle cx="12" cy="9" r="2.5" />
    </svg>
  );
}
function IconPlay(props) {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M8 5v14l11-7z" />
    </svg>
  );
}
function IconArrow(props) {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <path d="M5 12h14" />
      <path d="M13 6l6 6-6 6" />
    </svg>
  );
}

function useRefractionReveal(threshold = 0.15) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const dispMap = document.querySelector('#glass-refraction feDisplacementMap');
    if (!dispMap || reduce) return;
    let raf = 0;
    let start = 0;
    const DUR = 1400;
    const run = (ts) => {
      if (!start) start = ts;
      const t = Math.min(1, (ts - start) / DUR);
      const eased = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
      const peak = Math.sin(eased * Math.PI);
      dispMap.setAttribute('scale', (peak * 50).toFixed(2));
      if (t < 1) {
        raf = requestAnimationFrame(run);
      } else {
        dispMap.setAttribute('scale', '0');
      }
    };
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        raf = requestAnimationFrame(run);
        obs.unobserve(el);
      }
    }, { threshold });
    obs.observe(el);
    return () => {
      obs.disconnect();
      if (raf) cancelAnimationFrame(raf);
    };
  }, [threshold]);
  return ref;
}

// ─── Hero (cinematic) ───
function Hero() {
  const d = SITE_DATA;
  const refractRef = useRefractionReveal(0.15);
  const badges = d.heroBadges || [];
  const ctaLabel = d.contact?.ctaLabel || 'Get in Touch';
  return (
    <section id="hero" className={`hero-cinema ${d.heroVideo ? '' : 'no-video'}`}>
      {d.heroVideo ? (
        <video
          className="hero-video"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          aria-hidden="true"
        >
          <source src={d.heroVideo} type="video/mp4" />
        </video>
      ) : (
        <div
          className="hero-fallback-bg"
          aria-hidden="true"
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'radial-gradient(120% 100% at 75% 18%, #2a1a15 0%, #14100e 42%, #080808 100%)',
          }}
        />
      )}
      <div className="hero-blur-overlay" aria-hidden="true" />

      <div className="hero-cinema-content">
        <div className="hero-cinema-left">
          <div className="hero-meta animate-blur-fade-up" style={{ animationDelay: '300ms' }}>
            {badges.map((b, i) => (
              <span className="hero-meta-item" key={i}>
                <IconSparkle /> <span>{b}</span>
              </span>
            ))}
            {d.location && (
              <span className="hero-meta-item">
                <IconMapPin /> <span>{d.location}</span>
              </span>
            )}
          </div>

          <div className="refract-stage" ref={refractRef}>
            <h1
              className="hero-cinema-title refract-target animate-blur-fade-up"
              style={{ animationDelay: '400ms' }}
            >
              {d.name}
            </h1>
            <span className="refract-panel" aria-hidden="true" />
          </div>

          <p
            className="hero-cinema-desc refract-blend animate-blur-fade-up"
            style={{ animationDelay: '500ms' }}
          >
            {d.tagline}
          </p>

          <div className="hero-cinema-actions">
            <a
              href="/contact"
              className="btn-watch animate-blur-fade-up"
              style={{ animationDelay: '600ms' }}
            >
              <IconPlay /> <span>{ctaLabel}</span>
            </a>
            <a
              href="#experience"
              className="btn-learn liquid-glass animate-blur-fade-up"
              style={{ animationDelay: '700ms' }}
            >
              <span>See My Work</span>
              <IconArrow />
            </a>
          </div>
        </div>

        <div
          className="hero-cinema-portrait animate-blur-fade-up"
          style={{ animationDelay: '450ms' }}
        >
          <img
            src="/headshot.svg"
            alt={`Portrait of ${d.name}`}
            width="520"
            height="520"
            loading="eager"
            fetchpriority="high"
          />
        </div>
      </div>
    </section>
  );
}

// ─── About ───
function About() {
  const d = SITE_DATA;
  return (
    <section id="about" className="about-section">
      <div className="about-inner">
        <div className="about-text">
          <Reveal><span className="label">About</span></Reveal>
          <Reveal delay={0.05}><h2 className="section-heading">{d.aboutHeading || 'About'}</h2></Reveal>
          {d.about.map((p, i) => <Reveal key={i} delay={0.1 + i * 0.05}><p>{p}</p></Reveal>)}
        </div>
        <div className="about-stats">
          {d.stats.map((s, i) => (
            <Reveal key={i} delay={i * 0.08}>
              <div className="stat-card">
                <div className="stat-num">{s.number}</div>
                <div className="stat-label">{s.label}</div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Experience ───
function Experience() {
  const [openIdx, setOpenIdx] = useState(null);
  const [openCats, setOpenCats] = useState({});
  const d = SITE_DATA.experience;

  const toggleCat = (eIdx, cIdx) => {
    const key = `${eIdx}-${cIdx}`;
    setOpenCats(prev => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <section id="experience" className="experience-section">
      <Reveal><span className="label">Career</span></Reveal>
      <Reveal delay={0.05}><h2 className="section-heading">Where I've Made Impact</h2></Reveal>
      <div className="exp-timeline">
        {d.map((job, eIdx) => (
          <Reveal key={eIdx} delay={eIdx * 0.08}>
            <div className={`exp-card ${openIdx === eIdx ? 'expanded' : ''}`} style={{ '--accent': job.color }}>
              <div className="exp-dot" />
              <div className="exp-header">
                <div>
                  <h3 className="exp-company">{job.company}</h3>
                  <span className="exp-role">{job.role}</span>
                </div>
                <span className="exp-dates">{job.dates}</span>
              </div>
              <p className="exp-summary">{job.summary}</p>
              {job.categories?.length > 0 && (
                <>
                  <button className="exp-toggle" onClick={() => setOpenIdx(openIdx === eIdx ? null : eIdx)}>
                    {openIdx === eIdx ? 'Hide details' : 'Show details'}
                    <span className={`exp-arrow ${openIdx === eIdx ? 'up' : ''}`}>↓</span>
                  </button>
                  {openIdx === eIdx && (
                    <div className="exp-details">
                      {job.categories.map((cat, cIdx) => {
                        const isOpen = openCats[`${eIdx}-${cIdx}`];
                        return (
                          <div key={cIdx} className="exp-category">
                            <button className="exp-cat-btn" onClick={() => toggleCat(eIdx, cIdx)}>
                              <span className={`exp-cat-arrow ${isOpen ? 'open' : ''}`}>›</span>
                              {cat.name}
                            </button>
                            {isOpen && (
                              <ul className="exp-cat-items">
                                {cat.items.map((item, iIdx) => <li key={iIdx}>{item}</li>)}
                              </ul>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  )}
                </>
              )}
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

// ─── Skills ───
function Skills() {
  const d = SITE_DATA.skills || [];
  if (!d.length) return null;
  return (
    <section id="skills" className="skills-section">
      <Reveal><span className="label">Competencies</span></Reveal>
      <Reveal delay={0.05}><h2 className="section-heading">What I Bring to the Table</h2></Reveal>
      <div className="skills-grid">
        {d.map((s, i) => (
          <Reveal key={i} delay={i * 0.06}>
            <div className="skill-card">
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
              <div className="skill-tags">
                {s.tags.map((t, j) => <span key={j} className="skill-tag">{t}</span>)}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

// ─── Certifications ───
function Certifications() {
  const d = SITE_DATA.certifications || [];
  if (!d.length) return null;
  return (
    <section id="certs" className="certs-section">
      <Reveal><span className="label">Certifications</span></Reveal>
      <Reveal delay={0.05}><h2 className="section-heading">{SITE_DATA.certHeading || 'Certifications'}</h2></Reveal>
      <div className="certs-grid">
        {d.map((c, i) => (
          <Reveal key={i} delay={i * 0.04}>
            <div className="cert-chip">
              <div className="cert-icon" aria-hidden="true">✓</div>
              <span>{c}</span>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

// ─── Projects ───
function BentoCard({ project, sizeClass, delay = 0 }) {
  const [revealRef, vis] = useReveal();
  const cardRef = useRef(null);
  useEffect(() => {
    const el = cardRef.current;
    if (!el) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) return;
    let raf = 0;
    let targetX = 50, targetY = 50;
    let curX = 50, curY = 50;
    let active = false;
    const tick = () => {
      curX += (targetX - curX) * 0.1;
      curY += (targetY - curY) * 0.1;
      el.style.setProperty('--mouse-x', curX.toFixed(2) + '%');
      el.style.setProperty('--mouse-y', curY.toFixed(2) + '%');
      if (active || Math.abs(targetX - curX) > 0.2 || Math.abs(targetY - curY) > 0.2) {
        raf = requestAnimationFrame(tick);
      } else {
        raf = 0;
      }
    };
    const onMove = (ev) => {
      const r = el.getBoundingClientRect();
      targetX = ((ev.clientX - r.left) / r.width) * 100;
      targetY = ((ev.clientY - r.top) / r.height) * 100;
      if (!raf) raf = requestAnimationFrame(tick);
    };
    const onEnter = () => {
      active = true;
      el.classList.add('is-hover');
      if (!raf) raf = requestAnimationFrame(tick);
    };
    const onLeave = () => {
      active = false;
      el.classList.remove('is-hover');
    };
    el.addEventListener('mousemove', onMove);
    el.addEventListener('mouseenter', onEnter);
    el.addEventListener('mouseleave', onLeave);
    return () => {
      el.removeEventListener('mousemove', onMove);
      el.removeEventListener('mouseenter', onEnter);
      el.removeEventListener('mouseleave', onLeave);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);
  const setRef = (node) => {
    cardRef.current = node;
    if (revealRef) revealRef.current = node;
  };
  return (
    <a
      ref={setRef}
      href={project.link}
      target="_blank"
      rel="noopener"
      className={`bento-card glass-panel ${sizeClass}`}
      style={{
        opacity: vis ? 1 : 0,
        transform: vis ? 'translate3d(0,0,0)' : 'translate3d(0,32px,0)',
        transition: `opacity 0.7s ease ${delay}s, transform 0.7s ease ${delay}s`
      }}
    >
      <span className="bento-glow" aria-hidden="true" />
      <div className="bento-inner">
        <span className="project-type">{project.type}</span>
        <h3>{project.title}</h3>
        <p>{project.desc}</p>
        <span className="project-arrow">→</span>
      </div>
    </a>
  );
}

function Projects() {
  const d = SITE_DATA.projects || [];
  if (!d.length) return null;
  const sizes = ['feat', 'small-a', 'small-b', 'wide'];
  return (
    <section id="projects" className="projects-section">
      <Reveal><span className="label">Building</span></Reveal>
      <Reveal delay={0.05}><h2 className="section-heading">Side Projects & Content</h2></Reveal>
      <div className="bento-grid">
        {d.map((p, i) => (
          <BentoCard key={i} project={p} sizeClass={sizes[i] || 'small-a'} delay={i * 0.08} />
        ))}
      </div>
    </section>
  );
}

// ─── Contact ───
function Contact() {
  const s = SITE_DATA.social || {};
  const c = SITE_DATA.contact || {};
  const secondary = [
    { label: 'LinkedIn', href: s.linkedin },
    { label: 'YouTube', href: s.youtube },
    { label: 'GitHub', href: s.github },
    { label: 'Medium', href: s.medium },
  ].filter((l) => l.href);
  return (
    <section id="contact" className="contact-section">
      <Reveal><span className="label">Connect</span></Reveal>
      <Reveal delay={0.05}><h2 className="section-heading">{c.heading || "Let's Talk"}</h2></Reveal>
      {c.sub && (
        <Reveal delay={0.1}>
          <p className="contact-sub">{c.sub}</p>
        </Reveal>
      )}
      <Reveal delay={0.15}>
        <a href="/contact" className="btn-filled contact-primary-cta">{c.ctaLabel || 'Get in Touch'} →</a>
      </Reveal>
      {s.email && (
        <Reveal delay={0.2}>
          <p className="contact-secondary-line">
            Prefer email? <a href={`mailto:${s.email}`} className="contact-email-link" aria-label={`Email ${SITE_DATA.name}`}>Email me</a>
          </p>
        </Reveal>
      )}
      {secondary.length > 0 && (
        <Reveal delay={0.25}>
          <div className="contact-links">
            {secondary.map((l, i) => (
              <a key={i} href={l.href} target="_blank" rel="noopener" className="contact-chip">{l.label}</a>
            ))}
          </div>
        </Reveal>
      )}
    </section>
  );
}

// ─── Footer ───
function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="site-footer">
      <span>© {year} {SITE_DATA.name}</span>
      <span className="footer-sep"> · </span>
      <a href="/llms.txt" className="footer-link">llms.txt</a>
      <span className="footer-sep"> · </span>
      <a href="https://github.com/aroramit17/linkedin-to-site" target="_blank" rel="noopener" className="footer-link">Built with the LinkedIn&nbsp;→&nbsp;Site template</a>
    </footer>
  );
}

// ─── App ───
export default function App() {
  return (
    <>
      <div className="grain" />
      <Nav />
      <Hero />
      <About />
      <Experience />
      <Certifications />
      <Skills />
      <Projects />
      <Contact />
      <Footer />
    </>
  );
}
