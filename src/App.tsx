import React, { useCallback, useEffect, useState } from 'react';
import { CASE_STUDIES } from './data/portfolioData';
import { CaseStudy } from './types/portfolio';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import {
  ApproachSection,
  ContactSection,
  ExperienceSection,
  SkillsSection,
  WorkSection,
} from './components/Sections';
import { CaseDrawer } from './components/CaseDrawer';

/** Fade sections in once as they scroll into view. */
const useReveal = () => {
  useEffect(() => {
    const items = document.querySelectorAll<HTMLElement>('.reveal');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 }
    );
    items.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
};

export const App: React.FC = () => {
  const [selected, setSelected] = useState<CaseStudy | null>(null);
  useReveal();

  const close = useCallback(() => setSelected(null), []);

  const navigate = useCallback((direction: 'prev' | 'next') => {
    setSelected((current) => {
      if (!current) return current;
      const idx = CASE_STUDIES.findIndex((c) => c.id === current.id);
      const n = CASE_STUDIES.length;
      return CASE_STUDIES[direction === 'next' ? (idx + 1) % n : (idx - 1 + n) % n];
    });
  }, []);

  return (
    <>
      <Header />
      <main>
        <Hero />
        <WorkSection onOpen={setSelected} />
        <ApproachSection />
        <ExperienceSection />
        <SkillsSection />
        <ContactSection />
      </main>
      <CaseDrawer study={selected} onClose={close} onNavigate={navigate} />
    </>
  );
};

export default App;
