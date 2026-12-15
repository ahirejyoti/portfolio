import React, { useRef } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { HERO_METRICS, PROFILE } from '../data/portfolioData';
import { ParticleSeam } from './ParticleSeam';

export const Hero: React.FC = () => {
  const cardRef = useRef<HTMLDivElement>(null);

  return (
    <section className="hero" id="top">
      <div className="container">
        <div className="hero-top">
          <div>
            <p className="mono eyebrow" style={{ marginBottom: 24 }}>
              Lead UX Designer · Researcher · Strategist
            </p>
            <h1 className="hero-title serif">
              Designed for people.
              <br />
              <em>Proven by evidence.</em>
            </h1>
          </div>

          <div className="hero-side">
            <p>
              I'm {PROFILE.name}. For 10+ years I've designed banking, fintech, analytics and
              AI-enabled enterprise products, led a 12-person design team, and grounded each
              decision in research and data.
            </p>
            <div className="hero-actions">
              <a href="#work" className="btn btn-accent">
                View work
              </a>
              <a href={PROFILE.cvPdfUrl} download={PROFILE.cvPdfFilename} className="link-arrow">
                Download CV <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        <div className="hero-visual reveal">
          <div className="hero-before">
            <span className="mono eyebrow">Before · What research found</span>
            <ul className="before-list">
              <li>
                <strong>14</strong>
                <span>tab switches to fix one payment exception</span>
              </li>
              <li>
                <strong>38%</strong>
                <span>of handling time spent hunting old records</span>
              </li>
              <li>
                <strong>11.4%</strong>
                <span>of repairs sent back by checkers</span>
              </li>
            </ul>
            <p className="before-foot">34 practitioners · 312 observations · 16 usability tests</p>
          </div>

          <div className="hero-card" ref={cardRef}>
            <div className="hero-card-top">
              <span>After · Clear Queue redesign</span>
              <span>Case 01</span>
            </div>
            <p className="hero-card-quote">
              From fourteen tab switches to one calm, keyboard-first workbench.
            </p>
            <div className="hero-card-stats">
              <div>
                <strong>−42%</strong>
                <span>Target handling time</span>
              </div>
              <div>
                <strong>−65%</strong>
                <span>Target SLA breaches</span>
              </div>
              <div>
                <strong>6.3/7</strong>
                <span>Ease score, N=16</span>
              </div>
            </div>
          </div>

          <ParticleSeam anchorRef={cardRef} />
        </div>

        <div className="metrics reveal" style={{ marginTop: 56 }}>
          {HERO_METRICS.map((m) => (
            <div className="metric" key={m.value}>
              <strong>{m.value}</strong>
              <span>{m.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
