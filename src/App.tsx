import { useEffect, useState } from "react";
import { MotionConfig } from "framer-motion";
import {
  Sun,
  Moon,
  Menu,
  X,
  MapPin,
  GraduationCap,
  Globe2,
  Code2,
  BriefcaseBusiness,
  Download,
  Mail,
  Layers3,
  Terminal,
  Check,
  Sparkles,
  Brain,
  CarFront,
  Languages,
  Copy,
} from "lucide-react";
import { FaGithub as Github, FaLinkedin as Linkedin } from "react-icons/fa";
import { portfolio, projectStack, projectUsedSkills, skillGroups } from "./data/portfolio";
import { translations, type Language } from "./locales";
import { TechIcon } from "./components/TechIcon";
import { ProjectGallery } from "./components/ProjectGallery";
import { ArchitectureDiagram } from "./components/ArchitectureDiagram";
import { Reveal, External, SectionHeading } from "./components/ui";
import { readPreference, usePreference } from "./hooks/usePreference";
import "./App.css";

const copyrightYear = new Date().getFullYear();
const sectionIds = [
  "home",
  "about",
  "skills",
  "projects",
  "background",
  "contact",
];

export default function App() {
  const [lang, setLang] = usePreference<Language>(
    "portfolio-language",
    readPreference("portfolio-language", "ja") === "en" ? "en" : "ja",
  );
  const [theme, setTheme] = usePreference<"dark" | "light">(
    "portfolio-theme",
    readPreference("portfolio-theme", "dark") === "light" ? "light" : "dark",
  );
  const [menu, setMenu] = useState(false);
  const [copyState, setCopyState] = useState<"idle" | "copied" | "failed">("idle");
  const [hash, setHash] = useState(window.location.hash);
  const t = translations[lang];
  const detail = hash.startsWith("#/projects/yourguyinjapan");
  useEffect(() => {
    const update = () => {
      setHash(window.location.hash);
      setMenu(false);
    };
    window.addEventListener("hashchange", update);
    return () => window.removeEventListener("hashchange", update);
  }, []);
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.documentElement.lang = lang;
    document.title = detail ? t.detailTitle : t.metaTitle;
    const description = document.querySelector('meta[name="description"]');
    description?.setAttribute(
      "content",
      detail ? t.detailDescription : t.intro,
    );
    document
      .querySelector('meta[property="og:description"]')
      ?.setAttribute("content", detail ? t.detailDescription : t.intro);
    document
      .querySelector('meta[property="og:title"]')
      ?.setAttribute("content", document.title);
    document
      .querySelector('meta[property="og:locale"]')
      ?.setAttribute("content", lang === "ja" ? "ja_JP" : "en_US");
  }, [theme, lang, detail, t]);
  useEffect(() => {
    if (detail) window.scrollTo({ top: 0 });
    else {
      const id = window.location.hash.slice(1);
      if (id)
        requestAnimationFrame(() =>
          document.getElementById(id)?.scrollIntoView(),
        );
    }
  }, [detail]);
  useEffect(() => {
    const close = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenu(false);
    };
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, []);
  useEffect(() => {
    if (portfolio.siteUrl) {
      document
        .querySelector('link[rel="canonical"]')
        ?.setAttribute("href", portfolio.siteUrl);
      document
        .querySelector('meta[property="og:url"]')
        ?.setAttribute("content", portfolio.siteUrl);
    }
  }, []);
  const social = (
    <>
      {portfolio.github && (
        <External href={portfolio.github}>
          <Github size={18} />
          GitHub
        </External>
      )}
      {portfolio.portfolioRepository && (
        <External href={portfolio.portfolioRepository}>
          <Github size={18} />
          {t.portfolioSource}
        </External>
      )}
      {portfolio.linkedin && (
        <External href={portfolio.linkedin}>
          <Linkedin size={18} />
          LinkedIn
        </External>
      )}
    </>
  );
  return (
    <MotionConfig reducedMotion="user">
      <a
        href="#main"
        className="skip-link"
        onClick={(event) => {
          event.preventDefault();
          const main = document.getElementById("main");
          main?.focus();
          main?.scrollIntoView();
        }}
      >
        {lang === "ja" ? "本文へスキップ" : "Skip to content"}
      </a>
      <header className="header">
        <div className="nav-shell">
          <a href="#home" className="brand" aria-label="Mohamed Ghazy home">
            <span className="brand-mark">
              mg<span>.</span>
            </span>
            <span className="brand-name">MOHAMED GHAZY</span>
          </a>
          <nav
            className="desktop-nav"
            aria-label={
              lang === "ja" ? "メインナビゲーション" : "Main navigation"
            }
          >
            {sectionIds.slice(1, 5).map((id, i) => (
              <a
                key={id}
                href={`#${id}`}
                aria-current={hash === `#${id}` ? "location" : undefined}
              >
                {t.nav[i + 1]}
              </a>
            ))}
          </nav>
          <div className="nav-actions">
            <button
              className="language-toggle"
              onClick={() => setLang(lang === "ja" ? "en" : "ja")}
              aria-label={
                lang === "ja" ? "Switch to English" : "日本語に切り替える"
              }
            >
              <Globe2 size={15} />
              <span className={lang === "ja" ? "selected" : ""}>JP</span>
              <span className="divider">/</span>
              <span className={lang === "en" ? "selected" : ""}>EN</span>
            </button>
            <button
              className="icon-button"
              aria-label={t.theme}
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            >
              {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
            </button>
            <a href="#contact" className="nav-contact">
              {t.contact}
            </a>
            <button
              className="icon-button mobile-toggle"
              onClick={() => setMenu(!menu)}
              aria-label={t.menu}
              aria-expanded={menu}
              aria-controls="mobile-nav"
            >
              {menu ? <X /> : <Menu />}
            </button>
          </div>
        </div>
        {menu && (
          <nav id="mobile-nav" className="mobile-nav" aria-label={t.menu}>
            {sectionIds.map((id, i) => (
              <a key={id} href={`#${id}`} onClick={() => setMenu(false)}>
                {t.nav[i]}
              </a>
            ))}
          </nav>
        )}
      </header>
      <main id="main" tabIndex={-1}>
        {detail ? (
          <div className="container project-page">
            <a className="back-link" href="#projects">
              {t.back}
            </a>
            <Reveal>
              <div className="project-title">
                <span className="status-pill">
                  <span />
                  {t.development}
                </span>
                <p className="eyebrow">FULL-STACK DEVELOPMENT</p>
                <h1>
                  YourGuyInJapan<span className="accent">.</span>
                </h1>
                <p className="lead">{t.projectDescription}</p>
                <div className="stack-list">
                  {projectStack.map((name) => (
                    <span key={name}>
                      <TechIcon name={name} />
                      {name}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
            <p className="case-study-label">{t.caseStudy}</p>
            <p className="collaborative-note">{t.collaborativeNote}</p>
            <div className="detail-grid">
              <Reveal className="card">
                <p className="eyebrow">{t.prototype}</p>
                <h2>{t.overview}</h2>
                <p>{t.category}</p>
                <p>{t.projectNote}</p>
              </Reveal>
              <Reveal className="card">
                <Globe2 className="card-icon" />
                <h2>{t.motivation}</h2>
                <p>{t.motivationText}</p>
              </Reveal>
            </div>
            <section className="detail-section">
              <h2>{t.architecture}</h2>
              <p className="muted">{t.architectureNote}</p>
              <ArchitectureDiagram labels={[t.client, t.server, t.database, t.payments]} nodes={t.architectureNodes} />
            </section>
            <div className="detail-grid">
              <section className="card">
                <h2>{t.features}</h2>
                <p>{t.featureNote}</p>
                <ul className="feature-list">
                  {t.featureItems.map((item, i) => {
                    const status = t.featureStatuses[i];
                    const statusLabel = status === "implemented" ? t.statusImplemented : status === "limited" ? t.statusLimited : t.planned;
                    return <li key={item}><span>{item}</span><span className={`feature-status ${status}`}>{statusLabel}</span></li>;
                  })}
                </ul>
              </section>
              <section className="card">
                <h2>{t.challenges}</h2>
                <p>{t.challengeNote}</p>
                {t.challengeItems.map((item) => <div className="challenge" key={item}><Code2 className="card-icon" /><h3>{item}</h3></div>)}
              </section>
            </div>
            <section className="detail-section">
              <h2>{t.evidence}</h2>
              <ul className="evidence-grid">{t.evidenceItems.map((item) => <li className="card" key={item}><Check size={18} aria-hidden="true" />{item}</li>)}</ul>
            </section>
            <section className="detail-section">
              <h2>{t.limitations}</h2>
              <ul className="limitation-list">{t.limitationItems.map((item) => <li key={item}>{item}</li>)}</ul>
            </section>
            <section className="detail-section">
              <h2>{t.gallery}</h2>
              <p className="muted">{t.demoUnavailable}</p>
              <ProjectGallery items={portfolio.project.screenshots.map((screen) => ({ src: screen.src, caption: t.galleryCaptions[screen.alt] }))} labels={{ open: t.galleryOpen, close: t.galleryClose, previous: t.galleryPrevious, next: t.galleryNext }} />
            </section>
            <section className="card project-resources">
              <h2>{t.resources}</h2>
              <div className="social-links">
                {portfolio.project.github && <External href={portfolio.project.github}><Github size={18} />{t.repository}</External>}
                {portfolio.project.demo && <External href={portfolio.project.demo}>Live demo</External>}
                {portfolio.github && <External href={portfolio.github}><Github size={18} />GitHub profile</External>}
              </div>
              <p>{t.demoUnavailable}</p>
            </section>
          </div>
        ) : (
          <>
            <section id="home" className="hero container">
              <Reveal className="hero-content">
                <div className="status-pill">
                  <span />
                  {t.available}
                </div>
                <p className="hero-greeting">{t.greeting}</p>
                <h1>
                  {t.heroA}
                  <br />
                  <span className="gradient-text">{t.heroB}</span>
                </h1>
                <p className="hero-intro">{t.intro}</p>
                <div className="hero-buttons">
                  <a className="button primary" href="#projects">
                    <Layers3 size={17} />
                    {t.projects}
                  </a>
                  <a className="button secondary" href="#contact">
                    {t.contact}
                  </a>
                  {portfolio.resume && (
                    <a className="text-link" href={portfolio.resume} download>
                      <Download size={16} />
                      {t.resume}
                    </a>
                  )}
                </div>
                <div className="hero-location">
                  <span>
                    <MapPin size={15} />
                    Tokyo, Japan
                  </span>
                  <span>
                    <GraduationCap size={17} />
                    {t.graduate}
                  </span>
                </div>
              </Reveal>
              <Reveal className="hero-art">
                <div className="orbit orbit-one" />
                <div className="orbit orbit-two" />
                <div className="art-cross cross-one">+</div>
                <div className="art-cross cross-two">+</div>
                <div className="developer-card">
                  <div className="code-bar">
                    <span />
                    <span />
                    <span />
                    <Terminal size={15} />
                  </div>
                  <div className="code-content">
                    <span className="code-comment">
                      // curiosity meets code
                    </span>
                    <p>
                      <span className="code-purple">const</span> developer ={" "}
                      {"{"}
                    </p>
                    <p className="indent">
                      name: <span className="code-green">'Mohamed Ghazy'</span>,
                    </p>
                    <p className="indent">
                      role:{" "}
                      <span className="code-green">'Software Developer'</span>,
                    </p>
                    <p className="indent">
                      basedIn:{" "}
                      <span className="code-green">'Tokyo, Japan'</span>,
                    </p>
                    <p className="indent">
                      mindset:{" "}
                      <span className="code-green">'Always learning'</span>
                    </p>
                    <p>{"}"};</p>
                    <p className="code-last">
                      developer.<span className="code-purple">build</span>();
                      <span className="cursor" />
                    </p>
                  </div>
                </div>
                <div className="floating-tag">
                  <Code2 size={19} />
                  <span>
                    Ideas into code
                    <span className="tag-sub">LEARN. BUILD. IMPROVE.</span>
                  </span>
                </div>
                <span className="art-caption">A WORK IN PROGRESS. ALWAYS.</span>
              </Reveal>
            </section>
            <div className="container summary-strip">
              <div>
                <MapPin />
                <span>
                  {t.based}
                  <strong>Tokyo, Japan</strong>
                </span>
              </div>
              <div>
                <GraduationCap />
                <span>
                  {t.educationLabel}
                  <strong>{t.educationValue}</strong>
                </span>
              </div>
              <div>
                <BriefcaseBusiness />
                <span>
                  2027 NEW GRADUATE<strong>{t.graduate}</strong>
                </span>
              </div>
            </div>
            <section id="about" className="container section">
              <SectionHeading label={t.aboutLabel} title={t.about} />
              <div className="about-grid">
                <Reveal className="card about-copy">
                  <div className="small-label">
                    <span className="accent">&lt;/&gt;</span> {portfolio.name}{" "}
                    <span className="muted">/ {portfolio.title}</span>
                  </div>
                  <p>{t.aboutText}</p>
                  <p>{t.aboutText2}</p>
                </Reveal>
                <Reveal className="card interests">
                  <Sparkles className="card-icon" />
                  <h3>{t.interests}</h3>
                  <div className="interest-list">
                    {t.interestValues.map(({ title, description }, i) => {
                      const InterestIcon = [
                        Brain,
                        Code2,
                        CarFront,
                        BriefcaseBusiness,
                        Languages,
                      ][i];
                      return (
                        <div key={title} className="interest-row">
                          <span className="interest-icon">
                            <InterestIcon size={17} aria-hidden="true" />
                          </span>
                          <div>
                            <h4>{title}</h4>
                            <p>{description}</p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                  <div className="interest-decoration" aria-hidden="true">
                    *
                  </div>
                </Reveal>
              </div>
            </section>
            <section id="skills" className="container section">
              <SectionHeading label={t.skillsLabel} title={t.skills} />
              <p className="section-note">{t.skillNote}</p>
              <div className="skills-grid">
                {skillGroups.map((group) => (
                  <Reveal className="card skill-card" key={group.key}>
                    <h3>{t[group.key]}</h3>
                    <div className="skill-list">
                      {group.skills.map((name, index) => (
                        <div className="skill" key={name}>
                          <TechIcon name={name} />
                          <span>{group.key === "aiDataScience" ? t.aiDataScienceItems[index] : name}</span>
                          <small className={`skill-source ${projectUsedSkills.has(name) ? "project" : "study"}`}>
                            {projectUsedSkills.has(name) ? t.skillProject : t.skillStudy}
                          </small>
                        </div>
                      ))}
                    </div>
                  </Reveal>
                ))}
              </div>
            </section>
            <section id="projects" className="container section">
              <SectionHeading label={t.projectLabel} title={t.projectHeading} />
              <Reveal className="featured-project">
                <div className="project-identity project-cover">
                  <img src="/projects/yourguyinjapan/homepage.webp" alt="YourGuyInJapan prototype homepage" loading="lazy" decoding="async" />
                  <span className="identity-type">LOCAL PROTOTYPE / {t.development}</span>
                </div>
                <div className="project-copy">
                  <span className="status-pill">
                    <span />
                    {t.development}
                  </span>
                  <h3>YourGuyInJapan</h3>
                  <p className="project-category">{t.category}</p>
                  <p>{t.projectDescription}</p>
                  <div className="stack-list">
                    {projectStack.slice(0, 6).map((name) => (
                      <span key={name}>{name}</span>
                    ))}
                  </div>
                  <a
                    className="button primary"
                    href="#/projects/yourguyinjapan"
                  >
                    {t.details}
                    <Layers3 size={17} />
                  </a>
                  <p className="project-note">{t.projectNote}</p>
                </div>
              </Reveal>
            </section>
            <section id="background" className="container section">
              <SectionHeading label={t.journeyLabel} title={t.journey} />
              <div className="background-grid">
                <Reveal className="card education-card">
                  <GraduationCap className="card-icon" />
                  <h3>{t.education}</h3>
                  <div className="timeline">
                    <span className="timeline-dot" />
                    <p className="accent">{t.dates}</p>
                    <h4>{t.course}</h4>
                    <p className="education-program">{t.program}</p>
                    <p>{portfolio.schoolName || t.schoolPending}</p>
                  </div>
                </Reveal>
                <Reveal className="card">
                  <BriefcaseBusiness className="card-icon" />
                  <h3>{t.qualifications}</h3>
                  <ul className="qualification-list">
                    {t.qualificationItems.map((item) => (
                      <li key={item}>
                        <Check size={15} />
                        {item}
                      </li>
                    ))}
                  </ul>
                </Reveal>
                <Reveal className="card">
                  <Globe2 className="card-icon" />
                  <h3>{t.languages}</h3>
                  <div className="language-list">
                    {t.languageItems.map((item, i) => (
                      <div className="language-card" key={item}>
                        <span className="language-flag" aria-hidden="true">
                          {["🇸🇦", "🇯🇵", "🇬🇧", "🇪🇸"][i]}
                        </span>
                        <div className="language-copy">
                          <h4>{item}</h4>
                          <p>{t.languageLevels[i]}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </Reveal>
                <Reveal className="card">
                  <Sparkles className="card-icon" />
                  <h3>{t.strengths}</h3>
                  <div className="strength-list">
                    {t.strengthItems.map((item) => (
                      <span key={item}>{item}</span>
                    ))}
                  </div>
                </Reveal>
              </div>
            </section>
            <section id="contact" className="container section">
              <Reveal className="contact-card">
                <p className="eyebrow">{t.contactLabel}</p>
                <h2>{t.contactHeading}</h2>
                <p>{t.contactText}</p>
                <div className="contact-actions">
                  {portfolio.email ? (
                    <a
                      className="button primary"
                      href={`mailto:${portfolio.email}`}
                    >
                      <Mail size={18} />
                      {t.email}
                    </a>
                  ) : (
                    <p className="contact-pending"><Mail size={17} />{t.contactPending}</p>
                  )}
                  {portfolio.email && <button className="button secondary" onClick={async () => {
                    try {
                      await navigator.clipboard.writeText(portfolio.email);
                      setCopyState("copied");
                    } catch { setCopyState("failed"); }
                    window.setTimeout(() => setCopyState("idle"), 2400);
                  }}><Copy size={17} />{copyState === "copied" ? t.copied : t.copyEmail}</button>}
                  <span className="sr-only" role="status" aria-live="polite">{copyState === "copied" ? t.copied : copyState === "failed" ? t.copyFailed : ""}</span>
                  {portfolio.resume && (
                    <a
                      className="button secondary"
                      href={portfolio.resume}
                      download
                    >
                      <Download size={18} />
                      {t.resume}
                    </a>
                  )}
                </div>
                <div className="social-links">{social}</div>
                <span className="contact-glow" aria-hidden="true" />
              </Reveal>
            </section>
          </>
        )}
      </main>
      <footer className="container footer">
        <a href="#home" className="brand-mark">
          mg<span>.</span>
        </a>
        <p>
          © {copyrightYear} Mohamed Ghazy<span>{t.footer}</span>
        </p>
        <a href="#home">{t.nav[0]}</a>
      </footer>
    </MotionConfig>
  );
}
