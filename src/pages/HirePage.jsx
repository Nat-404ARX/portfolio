import { useState } from "react";
import HireChat from "../components/HireChat.jsx";
import CvDownloadButton from "../components/CvDownloadButton.jsx";
import { INFO, APROPOS, EXPERIENCES, FORMATIONS, INTERETS, HARD_SKILLS, SOFT_SKILLS } from "../data/cvData.js";

const SECTIONS = [
  { key: "competences", label: "Mes Compétences"  },
  { key: "experience",  label: "Mes Expériences"  },
  { key: "formations",  label: "Mes Formations"   },
  { key: "apropos",     label: "À Propos"         },
];

function TimelineItem({ yearLabel, current, header, description }) {
  return (
    <div className="cv-timeline-item">
      <div className="cv-timeline-marker">
        <div className={`cv-dot${current ? " cv-dot--current" : ""}`} />
        <div className="cv-line" />
      </div>
      <div className="cv-timeline-content">
        <div className="cv-timeline-header">
          {header}
          <span className={`cv-year-tag${current ? " current" : ""}`}>
            {yearLabel}
          </span>
        </div>
        {description && <p className="cv-desc">{description}</p>}
      </div>
    </div>
  );
}

function LogoCell({ logo, alt }) {
  return logo
    ? <img src={logo} alt={alt} className="cv-logo" />
    : <div className="cv-logo cv-logo--placeholder" title="Logo à venir" />;
}

function IconLinkedIn() {
  return (
    <svg className="hire-coord-icon" viewBox="0 0 24 24" aria-hidden="true">
      <path fill="currentColor" d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
    </svg>
  );
}

function IconGitHub() {
  return (
    <svg className="hire-coord-icon" viewBox="0 0 24 24" aria-hidden="true">
      <path fill="currentColor" d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/>
    </svg>
  );
}

function InteretTag({ label, url }) {
  if (url && url !== "#") {
    return (
      <a href={url} target="_blank" rel="noreferrer" className="hire-interest-tag hire-interest-tag--link">
        {label}
      </a>
    );
  }
  if (url === "#") {
    return (
      <span className="hire-interest-tag hire-interest-tag--link hire-interest-tag--placeholder">
        {label}
      </span>
    );
  }
  return <span className="hire-interest-tag">{label}</span>;
}

export default function HirePage() {
  const [current, setCurrent] = useState(0);

  const prev = () => { if (current > 0)                    setCurrent(c => c - 1); };
  const next = () => { if (current < SECTIONS.length - 1) setCurrent(c => c + 1); };

  return (
    <main className="hire-page">

      <div className="app-header" />

      <div className="hire-body">

        {/* ────────────── COLONNE GAUCHE ─────────────────────── */}
        <aside className="hire-sidebar">

          <img src="/photoCV.jpg" alt="Nathan Vilquin" className="hire-sidebar-photo" />

          <div className="hire-sidebar-section">
            <p className="hire-sidebar-heading">Information diverse</p>
            <ul className="hire-sidebar-list">
              <li>{INFO.naissance}</li>
              <li>{INFO.localisation}</li>
              <li>{INFO.permis}</li>
            </ul>
          </div>

          <div className="hire-sidebar-section">
            <p className="hire-sidebar-heading">Mes coordonnées</p>
            <ul className="hire-sidebar-list">
              <li>{INFO.tel}</li>
              <li><a href={`mailto:${INFO.email}`}>{INFO.email}</a></li>
              <li className="hire-coord-link">
                <a href={INFO.linkedin} target="_blank" rel="noreferrer">
                  <IconLinkedIn />
                  LinkedIn
                </a>
              </li>
              <li className="hire-coord-link">
                <a href={INFO.github} target="_blank" rel="noreferrer">
                  <IconGitHub />
                  GitHub
                </a>
              </li>
            </ul>
          </div>

          <div className="hire-sidebar-section">
            <p className="hire-sidebar-heading">Centres d'intérêt</p>
            <div className="hire-interests">
              {INTERETS.map(({ label, url }) => (
                <InteretTag key={label} label={label} url={url} />
              ))}
            </div>
          </div>

        </aside>

        {/* ──────────────── CONTENU PRINCIPAL ────────────────── */}
        <div className="hire-content">

          <div className="hire-content-header">
            <div className="hire-name-row">
              <h1 className="hire-nom">Nathan Vilquin</h1>
              <CvDownloadButton className="hire-cv-btn" />
            </div>
            <p className="hire-titre-main">{INFO.titre}</p>
            <p className="hire-recherche-info">
              <span className="hire-code-tag">&lt;</span>
              {INFO.recherche}
              <span className="hire-code-tag">/&gt;</span>
            </p>
          </div>

          <div className="hire-nav">
            <button
              className="settings-arrow"
              onClick={prev}
              style={{ visibility: current === 0 ? "hidden" : "visible" }}
            >
              ‹
            </button>
            <div className="hire-section-badge">
              <h2 className="hire-section-title">{SECTIONS[current].label}</h2>
            </div>
            <button
              className="settings-arrow"
              onClick={next}
              style={{ visibility: current === SECTIONS.length - 1 ? "hidden" : "visible" }}
            >
              ›
            </button>
          </div>

          <div className="hire-slides-wrapper">
            <div
              className="hire-slides"
              style={{ transform: `translateX(-${current * 100}%)` }}
            >

              {/* ── Slide 0 : Compétences ── */}
              <div className="hire-slide hire-slide--skills">
                <div className="hire-skills-two-col">
                  <div className="hire-skills-group">
                    <p className="hire-skills-category">Hard Skills</p>
                    <ul className="skills-list">
                      {HARD_SKILLS.map(s => <li key={s}>{s}</li>)}
                    </ul>
                  </div>
                  <div className="hire-skills-group">
                    <p className="hire-skills-category">Soft Skills</p>
                    <ul className="skills-list">
                      {SOFT_SKILLS.map(s => <li key={s}>{s}</li>)}
                    </ul>
                  </div>
                </div>
              </div>

              {/* ── Slide 1 : Expériences ── */}
              <div className="hire-slide">
                <div className="cv-timeline">
                  {EXPERIENCES.map(exp => (
                    <TimelineItem
                      key={exp.company}
                      yearLabel={exp.year}
                      current={exp.current}
                      description={exp.description}
                      header={
                        <>
                          <LogoCell logo={exp.logo} alt={exp.company} />
                          <div>
                            <p className="cv-company">
                              {exp.siteUrl
                                ? <a href={exp.siteUrl} target="_blank" rel="noreferrer" className="cv-link">{exp.company}</a>
                                : exp.company}
                            </p>
                            <p className="cv-role">{exp.title} · {exp.location}</p>
                          </div>
                        </>
                      }
                    />
                  ))}
                </div>
              </div>

              {/* ── Slide 2 : Formations ── */}
              <div className="hire-slide">
                <div className="cv-timeline">
                  {FORMATIONS.map(f => (
                    <TimelineItem
                      key={f.degree}
                      yearLabel={f.years}
                      current={f.current}
                      header={
                        <>
                          <LogoCell logo={f.logo} alt={f.school} />
                          <div>
                            <p className="cv-company">{f.degree}</p>
                            <p className="cv-role">
                              {f.siteUrl
                                ? <a href={f.siteUrl} target="_blank" rel="noreferrer" className="cv-link">{f.school}</a>
                                : f.school}
                            </p>
                            {f.detail && <p className="cv-detail">{f.detail}</p>}
                          </div>
                        </>
                      }
                    />
                  ))}
                </div>
              </div>

              {/* ── Slide 3 : À propos ── */}
              <div className="hire-slide hire-slide--apropos">
                {APROPOS.split("\n\n").map((para, i) => (
                  <p key={i} className="hire-apropos-text">{para}</p>
                ))}
              </div>

            </div>
          </div>

          <div className="settings-dots hire-dots">
            {SECTIONS.map((s, i) => (
              <button
                key={i}
                className={`settings-dot${i === current ? " active" : ""}`}
                onClick={() => setCurrent(i)}
                title={s.label}
              />
            ))}
          </div>

        </div>
      </div>

      <HireChat />
    </main>
  );
}
