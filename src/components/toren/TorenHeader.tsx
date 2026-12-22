'use client';

import { useState } from 'react';
import { TOREN_BRAND } from '@/data/toren';

const NAV_ITEMS = [
  { label: 'HOME', href: '#home' },
  { label: 'ABOUT', href: '#about' },
  { label: 'SERVICES', href: '#services' },
  { label: 'PRODUCTS', href: '#products' },
  { label: 'WORK', href: '#work' },
  { label: 'CONTACT', href: '#contact' },
];

export function TorenHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  return (
    <header className="toren-header">
      <div className="toren-container toren-header-inner">
        <a href="#home" className="toren-logo" aria-label="TOREN Home">
          <img
            src="/brand/toren-logo.svg"
            alt="TOREN Software Solutions"
            className="toren-logo-svg"
          />
        </a>

        <nav className="toren-nav" aria-label="Primary Navigation">
          {NAV_ITEMS.map((item) => (
            <a key={item.href} href={item.href} className="toren-nav-link">
              {item.label}
            </a>
          ))}
          <a href="#contact" className="btn btn-outline toren-nav-cta">
            START A PROJECT
          </a>
        </nav>

        <button
          type="button"
          className="toren-mobile-toggle"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((prev) => !prev)}
        >
          {mobileOpen ? '✕' : '☰'}
        </button>
      </div>

      <div
        className={`toren-mobile-drawer ${mobileOpen ? 'toren-mobile-drawer--open' : ''}`}
        aria-hidden={!mobileOpen}
      >
        {NAV_ITEMS.map((item) => (
          <a
            key={item.href}
            href={item.href}
            className="toren-nav-link"
            onClick={handleNavClick}
            style={{ fontSize: '16px', padding: '6px 0' }}
          >
            {item.label}
          </a>
        ))}
        <a
          href="#contact"
          className="btn btn-gold"
          onClick={handleNavClick}
          style={{ marginTop: '8px' }}
        >
          START A PROJECT
        </a>
      </div>
    </header>
  );
}
