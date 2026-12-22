'use client';

import { useState, FormEvent } from 'react';
import { TOREN_BRAND } from '@/data/toren';

const FOOTER_LINKS = [
  { label: 'HOME', href: '#home' },
  { label: 'ABOUT', href: '#about' },
  { label: 'SERVICES', href: '#services' },
  { label: 'PRODUCTS', href: '#products' },
  { label: 'WORK', href: '#work' },
  { label: 'CONTACT', href: '#contact' },
];

export function TorenContactAndFooter() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [projectType, setProjectType] = useState('');
  const [message, setMessage] = useState('');
  const [website, setWebsite] = useState(''); // honeypot
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [feedback, setFeedback] = useState('');

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === 'submitting') return;

    setStatus('submitting');
    setFeedback('');

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          email,
          projectType,
          message,
          website,
          source: 'full-form',
        }),
      });
      const data = await res.json();

      if (!res.ok || !data.ok) {
        setStatus('error');
        setFeedback(data.error || 'Please check your input and try again.');
        return;
      }

      setStatus('success');
      setFeedback(data.message || 'Thank you. Your project inquiry has been saved.');
      setName('');
      setEmail('');
      setProjectType('');
      setMessage('');
    } catch {
      setStatus('error');
      setFeedback('Network error. Please try again.');
    }
  }

  return (
    <>
      <section id="contact" className="toren-section">
        <div className="toren-container toren-contact-grid">
          <div>
            <h2 className="toren-heading toren-section-title">HAVE AN IDEA WORTH BUILDING?</h2>
            <div className="toren-divider toren-divider--left">
              <span className="toren-divider-line" />
            </div>
            <p className="toren-about-body" style={{ marginBottom: '12px' }}>
              Let&apos;s explore opportunities to create meaningful technology and build something
              valuable.
            </p>

            <div className="toren-contact-info-list">
              <span className="toren-contact-label">Location</span>
              <span className="toren-contact-value">{TOREN_BRAND.location}</span>

              <span className="toren-contact-label">Email</span>
              <a href={`mailto:${TOREN_BRAND.email}`} className="toren-contact-value">
                {TOREN_BRAND.email}
              </a>

              <span className="toren-contact-label">Status</span>
              <span className="toren-contact-value">{TOREN_BRAND.availability}</span>
            </div>
          </div>

          <div className="toren-contact-form-card">
            <form onSubmit={handleSubmit} noValidate>
              <input
                type="text"
                name="website"
                value={website}
                onChange={(e) => setWebsite(e.target.value)}
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                style={{ display: 'none' }}
              />

              <div className="toren-form-group">
                <input
                  type="text"
                  className="toren-input"
                  placeholder="Enter your full name*"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  aria-label="Full name"
                />
              </div>

              <div className="toren-form-group">
                <input
                  type="email"
                  className="toren-input"
                  placeholder="Enter your email*"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  aria-label="Email address"
                />
              </div>

              <div className="toren-form-group">
                <input
                  type="text"
                  className="toren-input"
                  placeholder="Project type (e.g. Web App, API, AI Integration)"
                  value={projectType}
                  onChange={(e) => setProjectType(e.target.value)}
                  aria-label="Project type"
                />
              </div>

              <div className="toren-form-group">
                <textarea
                  className="toren-textarea"
                  placeholder="Type your project requirements*"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  required
                  aria-label="Project requirements"
                />
              </div>

              <button
                type="submit"
                className="btn btn-gold"
                style={{ width: '100%' }}
                disabled={status === 'submitting'}
              >
                {status === 'submitting' ? 'SUBMITTING...' : 'SEND PROJECT INQUIRY'}
              </button>

              {feedback && (
                <div
                  className={`toren-form-status ${
                    status === 'success' ? 'toren-form-status--success' : 'toren-form-status--error'
                  }`}
                  role="status"
                >
                  {feedback}
                </div>
              )}
            </form>
          </div>
        </div>
      </section>

      <footer className="toren-footer">
        <div className="toren-container toren-footer-inner">
          <a href="#home" className="toren-logo" aria-label="TOREN Home">
            <img
              src="/brand/toren-logo.svg"
              alt="TOREN Software Solutions"
              className="toren-logo-svg"
            />
          </a>

          <nav className="toren-footer-links" aria-label="Footer Navigation">
            {FOOTER_LINKS.map((link) => (
              <a key={link.href} href={link.href} className="toren-nav-link">
                {link.label}
              </a>
            ))}
          </nav>

          <div style={{ fontSize: '12px', color: 'var(--text-dim)' }}>
            © {new Date().getFullYear()} {TOREN_BRAND.name}. All rights reserved.
          </div>
        </div>
      </footer>
    </>
  );
}
