import React, { useEffect, useRef } from 'react';
import { ArrowLeft, ArrowRight, X } from 'lucide-react';
import { CaseStudy } from '../types/portfolio';

interface CaseDrawerProps {
  study: CaseStudy | null;
  onClose: () => void;
  onNavigate: (direction: 'prev' | 'next') => void;
}

export const CaseDrawer: React.FC<CaseDrawerProps> = ({ study, onClose, onNavigate }) => {
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  // Keyboard: Escape closes, arrows move between case studies.
  useEffect(() => {
    if (!study) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onNavigate('next');
      if (e.key === 'ArrowLeft') onNavigate('prev');
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [study, onClose, onNavigate]);

  // Lock page scroll and restore focus to where it was when the drawer closes.
  const isOpen = Boolean(study);
  useEffect(() => {
    if (!isOpen) return;
    const previous = document.activeElement as HTMLElement | null;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    return () => {
      document.body.style.overflow = '';
      previous?.focus();
    };
  }, [isOpen]);

  // Start each case study at the top.
  useEffect(() => {
    panelRef.current?.scrollTo({ top: 0 });
  }, [study?.id]);

  if (!study) return null;

  return (
    <>
      <div className="drawer-backdrop" onClick={onClose} aria-hidden="true" />
      <div
        className="drawer"
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="drawer-title"
      >
        <div className="drawer-bar">
          <span className="mono">{study.category}</span>
          <div className="drawer-nav">
            <button type="button" className="icon-btn" onClick={() => onNavigate('prev')} aria-label="Previous case study">
              <ArrowLeft size={15} />
            </button>
            <button type="button" className="icon-btn" onClick={() => onNavigate('next')} aria-label="Next case study">
              <ArrowRight size={15} />
            </button>
            <button type="button" className="icon-btn" onClick={onClose} ref={closeRef} aria-label="Close case study">
              <X size={15} />
            </button>
          </div>
        </div>

        <div className="drawer-body">
          <span className="mono eyebrow">Case study</span>
          <h2 id="drawer-title" className="serif">
            {study.title}
          </h2>
          <p className="drawer-sub">{study.subtitle}</p>

          <div className="facts">
            <div>
              <span className="mono">Role</span>
              {study.role}
            </div>
            <div>
              <span className="mono">Context</span>
              {study.organization}
            </div>
            <div>
              <span className="mono">Timeline</span>
              {study.timeline}
            </div>
          </div>

          <p className="drawer-lead">{study.summary}</p>

          <div className="block">
            <h3 className="mono">The problem</h3>
            <p>{study.problem}</p>
          </div>

          <div className="block">
            <h3 className="mono">Research</h3>
            <p style={{ marginBottom: 8 }}>{study.research.approach}</p>
            <p style={{ marginBottom: 18, fontSize: 14, color: 'var(--muted)' }}>{study.research.sample}</p>
            <ul>
              {study.research.keyInsights.map((insight) => (
                <li key={insight}>{insight}</li>
              ))}
            </ul>
          </div>

          <div className="block">
            <h3 className="mono">Strategy</h3>
            <p style={{ marginBottom: 18 }}>{study.strategy.vpFraming}</p>
            <ul>
              {study.strategy.pillars.map((pillar) => (
                <li key={pillar}>{pillar}</li>
              ))}
            </ul>
          </div>

          <div className="block">
            <h3 className="mono">Process</h3>
            <ul className="steps">
              {study.process.map((s) => (
                <li key={s.phase}>
                  <span className="mono">{s.phase}</span>
                  <div>
                    <h4>{s.title}</h4>
                    <p>{s.detail}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="block">
            <h3 className="mono">Outcomes</h3>
            <div className="outcomes">
              {study.outcomes.map((o) => (
                <div className="outcome" key={o.label}>
                  <span className="mono">{o.label}</span>
                  <strong>{o.value}</strong>
                  <span>{o.context}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="block" style={{ marginBottom: 0 }}>
            <h3 className="mono">Accessibility &amp; system</h3>
            <ul>
              {study.accessibilityAndSystem.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </>
  );
};
