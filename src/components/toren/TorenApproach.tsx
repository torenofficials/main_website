'use client';

import { useState } from 'react';
import { TOREN_APPROACH } from '@/data/toren';

const TECH_LOGOS = [
  {
    name: 'NEXT.JS',
    svg: (
      <svg viewBox="0 0 24 24" width="34" height="34" fill="none" stroke="currentColor" strokeWidth="1.6">
        <circle cx="12" cy="12" r="10" />
        <path d="M8 16V8l9 11" />
        <path d="M16 8v5" />
      </svg>
    ),
  },
  {
    name: 'TYPESCRIPT',
    svg: (
      <svg viewBox="0 0 24 24" width="34" height="34" fill="none" stroke="currentColor" strokeWidth="1.6">
        <rect x="3" y="3" width="18" height="18" rx="2" />
        <path d="M7 11h5M9.5 11v6M14 14.5c0-1 .8-1.5 1.8-1.5s1.7.5 1.7 1.3c0 1.7-3.5 1.2-3.5 2.9 0 .8.8 1.3 1.8 1.3s1.7-.4 1.9-1" />
      </svg>
    ),
  },
  {
    name: 'REACT',
    svg: (
      <svg viewBox="0 0 24 24" width="34" height="34" fill="none" stroke="currentColor" strokeWidth="1.5">
        <circle cx="12" cy="12" r="2" fill="currentColor" />
        <ellipse cx="12" cy="12" rx="10" ry="4" />
        <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)" />
        <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(120 12 12)" />
      </svg>
    ),
  },
  {
    name: 'NODE.JS',
    svg: (
      <svg viewBox="0 0 24 24" width="34" height="34" fill="none" stroke="currentColor" strokeWidth="1.6">
        <polygon points="12 2 21 7 21 17 12 22 3 17 3 7 12 2" />
        <path d="M9 15V9l6 6V9" />
      </svg>
    ),
  },
  {
    name: 'POSTGRESQL',
    svg: (
      <svg viewBox="0 0 24 24" width="34" height="34" fill="none" stroke="currentColor" strokeWidth="1.6">
        <ellipse cx="12" cy="6" rx="7" ry="3" />
        <path d="M5 6v6c0 1.7 3.1 3 7 3s7-1.3 7-3V6" />
        <path d="M5 12v6c0 1.7 3.1 3 7 3s7-1.3 7-3v-6" />
      </svg>
    ),
  },
  {
    name: 'SUPABASE',
    svg: (
      <svg viewBox="0 0 24 24" width="34" height="34" fill="none" stroke="currentColor" strokeWidth="1.6">
        <path d="M13 3L4 14h7l-1 7 9-11h-7l1-7z" />
      </svg>
    ),
  },
];

export function TorenApproach() {
  const [offset, setOffset] = useState(0);
  const visibleLogos = [
    TECH_LOGOS[offset % TECH_LOGOS.length],
    TECH_LOGOS[(offset + 1) % TECH_LOGOS.length],
    TECH_LOGOS[(offset + 2) % TECH_LOGOS.length],
  ];

  return (
    <>
      <section className="toren-section toren-section--alt" style={{ paddingBottom: '72px' }}>
        <div className="toren-container">
          <div className="toren-section-header" style={{ marginBottom: '38px' }}>
            <h2 className="toren-heading toren-section-title">CORE TECHNOLOGIES</h2>
            <div className="toren-divider">
              <span className="toren-divider-line" />
            </div>
            <p className="toren-section-subtitle">
              Production-proven technologies TOREN uses to build reliable, scalable software:
            </p>
          </div>

          <div className="toren-tech-carousel">
            <button
              type="button"
              className="toren-carousel-arrow"
              aria-label="Previous technologies"
              onClick={() => setOffset((prev) => (prev - 1 + TECH_LOGOS.length) % TECH_LOGOS.length)}
            >
              ‹
            </button>

            <div className="toren-tech-carousel-track">
              {visibleLogos.map((tech) => (
                <div key={tech.name} className="toren-tech-logo-item">
                  <div className="toren-tech-logo-icon">{tech.svg}</div>
                  <span className="toren-tech-logo-name">{tech.name}</span>
                </div>
              ))}
            </div>

            <button
              type="button"
              className="toren-carousel-arrow"
              aria-label="Next technologies"
              onClick={() => setOffset((prev) => (prev + 1) % TECH_LOGOS.length)}
            >
              ›
            </button>
          </div>
        </div>
      </section>

      <div className="toren-stats-strip">
        <img
          src="/images/statistics-background.jpg"
          alt="TOREN server hardware infrastructure"
          className="toren-stats-bg-img"
        />
        <div className="toren-stats-overlay" aria-hidden="true" />
        <div className="toren-container toren-stats-grid">
          <div className="toren-stat-item">
            <span className="toren-stat-num">05</span>
            <p className="toren-stat-text">
              Structured engineering phases from discovery and architecture to deployment and
              maintenance.
            </p>
          </div>
          <div className="toren-stat-item">
            <span className="toren-stat-num">100%</span>
            <p className="toren-stat-text">
              Custom-engineered solutions tailored to your business rules, never generic templates.
            </p>
          </div>
          <div className="toren-stat-item">
            <span className="toren-stat-num">FULL</span>
            <p className="toren-stat-text">
              End-to-end ownership across frontend interfaces, backend APIs, and database
              architecture.
            </p>
          </div>
        </div>
      </div>

      <section id="approach" className="toren-section">
        <div className="toren-container">
          <div className="toren-section-header">
            <h2 className="toren-heading toren-section-title">DEVELOPMENT APPROACH</h2>
            <div className="toren-divider">
              <span className="toren-divider-line" />
            </div>
            <p className="toren-section-subtitle">
              Every TOREN engagement follows a disciplined, transparent five-phase engineering
              process designed to reduce risk and deliver reliable software.
            </p>
          </div>

          <div className="toren-approach-grid" style={{ gridTemplateColumns: 'repeat(3, 1fr)' }}>
            {TOREN_APPROACH.map((item, idx) => (
              <article key={item.step} className="toren-approach-card">
                <div className="toren-approach-thumb">
                  <img
                    src={`/images/approach-${(idx % 5) + 1}.jpg`}
                    alt={`${item.step}: ${item.title}`}
                    className="toren-approach-img"
                  />
                </div>
                <div className="toren-approach-phase">{item.step}</div>
                <h3 className="toren-approach-title">{item.title}</h3>
                <p className="toren-approach-desc">{item.description}</p>
              </article>
            ))}
          </div>

          <div style={{ textAlign: 'center' }}>
            <a href="#work" className="btn btn-outline">
              EXPLORE OUR WORK
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
