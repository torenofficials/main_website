import { TOREN_BRAND } from '@/data/toren';

export function TorenAbout() {
  return (
    <section id="about" className="toren-section">
      <div className="toren-container toren-about-grid">
        <div className="toren-about-visual">
          <img
            src="/images/about-toren.jpg"
            alt="TOREN software engineering workspace"
            className="toren-about-img"
          />
        </div>

        <div>
          <h2 className="toren-heading toren-section-title">ABOUT TOREN</h2>
          <div className="toren-divider toren-divider--left">
            <span className="toren-divider-line" />
          </div>

          <p className="toren-about-lead">{TOREN_BRAND.aboutLead}</p>
          <p className="toren-about-body">{TOREN_BRAND.aboutBody}</p>

          <div
            style={{
              borderLeft: '2px solid var(--accent-gold)',
              paddingLeft: '16px',
              marginBottom: '24px',
            }}
          >
            <h3
              className="toren-heading"
              style={{ fontSize: '15px', marginBottom: '6px', letterSpacing: '0.08em' }}
            >
              {TOREN_BRAND.philosophyTitle}
            </h3>
            <p className="toren-about-body" style={{ marginBottom: 0 }}>
              {TOREN_BRAND.philosophyBody}
            </p>
          </div>

          <div className="toren-social-row" aria-label="TOREN Social Links">
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="toren-social-circle"
              aria-label="TOREN on GitHub"
            >
              GH
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="toren-social-circle"
              aria-label="TOREN on LinkedIn"
            >
              IN
            </a>
            <a
              href={`mailto:${TOREN_BRAND.email}`}
              className="toren-social-circle"
              aria-label="Email TOREN"
            >
              @
            </a>
          </div>

          <div className="toren-btn-row">
            <a href="#contact" className="btn btn-gold">
              CONTACT US
            </a>
            <a href="#approach" className="btn btn-outline">
              OUR APPROACH
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
