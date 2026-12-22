'use client';

import { useState, FormEvent } from 'react';
import { TOREN_CAPABILITIES } from '@/data/toren';

export function TorenServices() {
  const [quickEmail, setQuickEmail] = useState('');
  const [quickWebsite, setQuickWebsite] = useState('');
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [feedback, setFeedback] = useState('');

  async function handleQuickSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === 'submitting') return;

    setStatus('submitting');
    setFeedback('');

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: quickEmail,
          website: quickWebsite,
          source: 'quick-banner',
        }),
      });
      const data = await res.json();

      if (!res.ok || !data.ok) {
        setStatus('error');
        setFeedback(data.error || 'Please enter a valid email address.');
        return;
      }

      setStatus('success');
      setFeedback(data.message || 'Consultation request received.');
      setQuickEmail('');
    } catch {
      setStatus('error');
      setFeedback('Network error. Please try again.');
    }
  }

  return (
    <>
      <section id="services" className="toren-section toren-section--alt">
        <div className="toren-container">
          <div className="toren-section-header">
            <h2 className="toren-heading toren-section-title">WHAT WE DO</h2>
            <div className="toren-divider">
              <span className="toren-divider-line" />
            </div>
            <p className="toren-section-subtitle">
              Core engineering capabilities powering every software product and digital platform
              built at TOREN.
            </p>
          </div>

          <div className="toren-services-grid">
            {TOREN_CAPABILITIES.map((cap, idx) => (
              <article key={cap.id} className="toren-service-card">
                <div className="toren-service-icon" aria-hidden="true">
                  0{idx + 1}
                </div>
                <h3 className="toren-service-title">{cap.shortTitle}</h3>
                <p className="toren-service-desc">{cap.description}</p>
              </article>
            ))}
          </div>

          <div className="toren-btn-row" style={{ justifyContent: 'center' }}>
            <a href="#approach" className="btn btn-outline">
              OUR PROCESS
            </a>
            <a href="#contact" className="btn btn-gold">
              START A PROJECT
            </a>
          </div>
        </div>
      </section>

      <section className="toren-quick-banner" aria-label="Quick Consultation Request">
        <div className="toren-quick-card">
          <h2 className="toren-heading" style={{ fontSize: '26px' }}>
            CONTACT US NOW
          </h2>
          <div className="toren-divider">
            <span className="toren-divider-line" />
          </div>
          <p className="toren-section-subtitle" style={{ marginBottom: '22px' }}>
            Leave your email address and we will reach out to discuss your software requirements.
          </p>

          <form onSubmit={handleQuickSubmit} noValidate>
            <input
              type="text"
              name="website"
              value={quickWebsite}
              onChange={(e) => setQuickWebsite(e.target.value)}
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              style={{ display: 'none' }}
            />
            <div className="toren-form-group">
              <input
                type="email"
                className="toren-input"
                placeholder="Enter your email address"
                value={quickEmail}
                onChange={(e) => setQuickEmail(e.target.value)}
                required
                aria-label="Email address for quick consultation"
              />
            </div>
            <button
              type="submit"
              className="btn btn-gold"
              style={{ width: '100%' }}
              disabled={status === 'submitting'}
            >
              {status === 'submitting' ? 'SENDING...' : 'REQUEST A CONSULTATION'}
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
      </section>
    </>
  );
}
