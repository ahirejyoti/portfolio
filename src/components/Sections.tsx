import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import {
  CASE_STUDIES,
  EDUCATION,
  EXPERIENCE,
  LEADERSHIP_PHILOSOPHY,
  PROFILE,
  RESEARCH_CAPABILITIES,
  SKILL_GROUPS,
} from '../data/portfolioData';
import { CaseStudy } from '../types/portfolio';

/** "Clear Queue — Payments Exceptions Workbench" → "Clear Queue" */
export const shortTitle = (title: string) => title.split(' — ')[0].replace(/"/g, '');

interface SectionHeadProps {
  eyebrow: string;
  title: React.ReactNode;
  intro?: string;
}

const SectionHead: React.FC<SectionHeadProps> = ({ eyebrow, title, intro }) => (
  <div className="section-head reveal">
    <div>
      <p className="mono eyebrow" style={{ marginBottom: 18 }}>
        {eyebrow}
      </p>
      <h2 className="section-title serif">{title}</h2>
    </div>
    {intro && <p className="section-intro">{intro}</p>}
  </div>
);

export const WorkSection: React.FC<{ onOpen: (study: CaseStudy) => void }> = ({ onOpen }) => (
  <section className="section" id="work">
    <div className="container">
      <SectionHead
        eyebrow="Selected work"
        title={
          <>
            Case studies, <em>briefly.</em>
          </>
        }
        intro="Five projects across banking, enterprise operations, analytics and design systems. Open any of them for the research, the decisions and the results."
      />

      <div className="work-list reveal">
        {CASE_STUDIES.map((study, i) => {
          const lead = study.outcomes[0];
          return (
            <button
              key={study.id}
              type="button"
              className="work-row"
              onClick={() => onOpen(study)}
              aria-label={`Open case study: ${shortTitle(study.title)}`}
            >
              <span className="work-index">{String(i + 1).padStart(2, '0')}</span>
              <span>
                <span className="mono" style={{ display: 'block', marginBottom: 8 }}>
                  {study.category}
                </span>
                <span className="work-title serif" style={{ display: 'block' }}>
                  {shortTitle(study.title)}
                </span>
                <span className="work-desc" style={{ display: 'block' }}>
                  {study.executiveHeadline}
                </span>
              </span>
              <span className="work-meta">
                <strong>{lead.value}</strong>
                <span>{lead.label}</span>
              </span>
              <span className="work-arrow" aria-hidden="true">
                <ArrowUpRight size={15} />
              </span>
            </button>
          );
        })}
      </div>
    </div>
  </section>
);

export const ApproachSection: React.FC = () => (
  <section className="section" id="approach">
    <div className="container">
      <SectionHead
        eyebrow="Approach"
        title={
          <>
            How I <em>work.</em>
          </>
        }
        intro="Four beliefs shape every project, and one research method carries each from the first interview to measured impact."
      />

      <div className="principles reveal">
        {LEADERSHIP_PHILOSOPHY.map((p) => (
          <article className="principle" key={p.number}>
            <span className="mono">{p.number}</span>
            <h3>{p.title}</h3>
            <p>{p.description}</p>
          </article>
        ))}
      </div>

      <div className="method reveal">
        {RESEARCH_CAPABILITIES.map((r) => (
          <div className="method-step" key={r.phase}>
            <span className="mono">{r.phase}</span>
            <h4>{r.title}</h4>
            <p>{r.detail}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export const ExperienceSection: React.FC = () => (
  <section className="section" id="experience">
    <div className="container">
      <SectionHead
        eyebrow="Experience"
        title={
          <>
            Where I've <em>been.</em>
          </>
        }
      />

      <div className="timeline">
        {EXPERIENCE.map((job) => (
          <article className="job reveal" key={job.company}>
            <div className="job-when">
              <span className="mono">{job.period}</span>
              <span>{job.location}</span>
            </div>
            <div>
              <h3>{job.role}</h3>
              <p className="job-company">{job.company}</p>
              <p className="job-summary">{job.summary}</p>
              <ul className="job-highlights">
                {job.highlights.map((h) => (
                  <li key={h.title}>
                    <strong>{h.title}</strong>
                    {h.metric && <span style={{ color: 'var(--muted)' }}> · {h.metric}</span>}
                  </li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>
    </div>
  </section>
);

export const SkillsSection: React.FC = () => (
  <section className="section" id="skills">
    <div className="container">
      <SectionHead
        eyebrow="Skills"
        title={
          <>
            What I <em>bring.</em>
          </>
        }
      />

      <div className="skills reveal">
        {SKILL_GROUPS.map((group) => (
          <div className="skill-col" key={group.category}>
            <span className="mono">{group.kicker}</span>
            <h3>{group.category}</h3>
            <ul>
              {group.skills.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="education reveal">
        {EDUCATION.map((e) => (
          <div className="edu" key={e.degree}>
            <span className="mono">
              {e.institution} · {e.year}
            </span>
            <h4>{e.degree}</h4>
            <p>{e.note}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export const ContactSection: React.FC = () => {
  const links = [
    { label: 'Email', value: PROFILE.email, href: `mailto:${PROFILE.email}` },
    { label: 'LinkedIn', value: 'View profile', href: PROFILE.linkedinUrl, external: true },
    { label: 'Phone', value: PROFILE.phone, href: `tel:${PROFILE.phone.replace(/-/g, '')}` },
    { label: 'CV', value: 'Download PDF', href: PROFILE.cvPdfUrl, download: PROFILE.cvPdfFilename },
    { label: 'CV', value: 'Download Word', href: PROFILE.cvDownloadUrl, download: PROFILE.cvFilename },
  ];

  return (
    <section className="contact" id="contact">
      <div className="container">
        <div className="contact-card reveal">
          <div>
            <p className="mono eyebrow" style={{ marginBottom: 24, color: '#8a877f' }}>
              {PROFILE.availability}
            </p>
            <h2 className="serif">
              Let's build something <em>people trust.</em>
            </h2>
          </div>

          <div className="contact-list">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                {...(l.external ? { target: '_blank', rel: 'noreferrer' } : {})}
                {...(l.download ? { download: l.download } : {})}
              >
                <span className="mono">{l.label}</span>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                  {l.value} <ArrowUpRight size={14} aria-hidden="true" />
                </span>
              </a>
            ))}
          </div>
        </div>

        <footer className="site-footer">
          <span>
            © {new Date().getFullYear()} {PROFILE.name}
          </span>
          <span>{PROFILE.location}</span>
        </footer>
      </div>
    </section>
  );
};
