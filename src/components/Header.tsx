import React, { useEffect, useState } from 'react';
import { PROFILE } from '../data/portfolioData';

const LINKS = [
  { href: '#work', label: 'Work' },
  { href: '#approach', label: 'Approach' },
  { href: '#experience', label: 'Experience' },
  { href: '#skills', label: 'Skills' },
];

export const Header: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`site-header${scrolled ? ' is-scrolled' : ''}`}>
      <div className="container">
        <a href="#top" className="brand" aria-label={`${PROFILE.name}, back to top`}>
          <span className="brand-mark" aria-hidden="true">
            j
          </span>
          {PROFILE.name}
        </a>

        <nav className="nav" aria-label="Main">
          {LINKS.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>

        <a href="#contact" className="btn btn-accent btn-sm">
          Get in touch
        </a>
      </div>
    </header>
  );
};
