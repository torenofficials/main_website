import { TOREN_BRAND } from '@/data/toren';

export function TorenHero() {
  return (
    <section id="home" className="toren-hero">
      <img
        src="/images/hero-background.jpg"
        alt="TOREN architectural technology studio"
        className="toren-hero-bg-img"
      />
      <div className="toren-hero-overlay" aria-hidden="true" />

      <div className="toren-hero-centerpiece">
        <div className="toren-hero-display" aria-hidden="true">
          TOREN
        </div>

        <h1 className="toren-hero-headline">{TOREN_BRAND.headline}</h1>
        <p className="toren-hero-sub">{TOREN_BRAND.supportingText}</p>

        <div className="toren-hero-actions">
          <a href="#products" className="btn btn-outline">
            EXPLORE OUR PRODUCTS
          </a>
          <a href="#about" className="btn btn-gold">
            DISCOVER TOREN
          </a>
        </div>
      </div>
    </section>
  );
}
