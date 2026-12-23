import { useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

const NAV_ITEMS = [
  { label: 'Results', href: '#results' },
  { label: 'Case Studies', href: '#work' },
  { label: 'Social Media', href: '#social' },
  { label: 'Services', href: '#services' },
  { label: 'Experience', href: '#about' },
  { label: 'Testimonials', href: '#testimonials' },
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <a href="#top" className="brand" aria-label={`${PROFILE.name} — Home`}>
          <span className="brand-mark" aria-hidden="true">
            {PROFILE.monogram}
          </span>
          <span>{PROFILE.name}</span>
        </a>

        <nav aria-label="Primary navigation">
          <ul className="nav-links">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <a className="nav-link" href={item.href}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="nav-actions">
          <a href="#contact" className="btn btn-yellow nav-cta">
            Let&apos;s Connect
            <ArrowUpRight size={16} strokeWidth={2.6} aria-hidden="true" />
          </a>
          <button
            type="button"
            className="menu-toggle"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setOpen((prev) => !prev)}
          >
            {open ? <X size={20} strokeWidth={2.6} /> : <Menu size={20} strokeWidth={2.6} />}
          </button>
        </div>
      </div>

      {open && (
        <nav id="mobile-nav" className="mobile-menu" aria-label="Mobile navigation">
          <ul className="mobile-menu-list">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <a
                  className="mobile-menu-link"
                  href={item.href}
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href="#contact"
            className="btn btn-dark-on-light"
            style={{ width: '100%' }}
            onClick={() => setOpen(false)}
          >
            Let&apos;s Connect
            <ArrowUpRight size={16} strokeWidth={2.6} aria-hidden="true" />
          </a>
        </nav>
      )}
    </header>
  );
}
