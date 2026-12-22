import { TOREN_PRODUCTS, TOREN_PROJECTS } from '@/data/toren';

const PRODUCT_IMAGES: Record<string, string> = {
  'toren-core': '/images/product-core.jpg',
  'toren-flow': '/images/product-flow.jpg',
};

const PROJECT_IMAGES: Record<string, string> = {
  'onbench-platform': '/images/project-onbench.jpg',
  'toren-digital-presence': '/images/project-toren.jpg',
};

export function TorenProductsAndWork() {
  return (
    <>
      <section id="products" className="toren-section toren-section--alt">
        <div className="toren-container">
          <div className="toren-section-header">
            <h2 className="toren-heading toren-section-title">OUR PRODUCTS</h2>
            <div className="toren-divider">
              <span className="toren-divider-line" />
            </div>
            <p className="toren-section-subtitle">
              Technology built with purpose. Explore the products developed by TOREN to solve
              meaningful problems and create better digital experiences.
            </p>
          </div>

          <div className="toren-split-stack">
            {TOREN_PRODUCTS.map((product, index) => {
              const isReversed = index % 2 === 1;
              const panelClass =
                product.accent === 'brown'
                  ? 'toren-split-panel toren-split-panel--brown'
                  : 'toren-split-panel toren-split-panel--olive';

              const textBlock = (
                <div className={panelClass}>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '10px',
                      marginBottom: '10px',
                    }}
                  >
                    <span
                      style={{
                        width: '30px',
                        height: '30px',
                        border: '1px solid var(--accent-gold)',
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontFamily: 'var(--font-display)',
                        fontSize: '12px',
                        color: 'var(--accent-gold)',
                      }}
                    >
                      {product.badge}
                    </span>
                    <h3 className="toren-split-title" style={{ marginBottom: 0 }}>
                      {product.name}
                    </h3>
                  </div>
                  <p className="toren-split-desc">{product.description}</p>
                  <p
                    className="toren-split-desc"
                    style={{ fontSize: '12.5px', color: 'var(--accent-gold)', marginBottom: '12px' }}
                  >
                    <strong>Problem Solved:</strong> {product.problemSolved}
                  </p>
                  <ul
                    style={{
                      listStyle: 'none',
                      marginBottom: '16px',
                      fontSize: '12.5px',
                      color: 'rgba(255,255,255,0.85)',
                    }}
                  >
                    {product.features.map((feat) => (
                      <li key={feat} style={{ marginBottom: '4px' }}>
                        • {feat}
                      </li>
                    ))}
                  </ul>
                  <div className="toren-tech-list">
                    {product.technologies.map((tech) => (
                      <span key={tech} className="toren-tech-tag">
                        {tech}
                      </span>
                    ))}
                  </div>
                  <div>
                    <a href={product.href} className="btn btn-outline">
                      EXPLORE PRODUCT
                    </a>
                  </div>
                </div>
              );

              const previewBlock = (
                <div className="toren-split-preview">
                  <img
                    src={PRODUCT_IMAGES[product.id] || '/images/product-core.jpg'}
                    alt={`${product.name} interface preview`}
                    className="toren-split-preview-img"
                  />
                </div>
              );

              return (
                <div
                  key={product.id}
                  className={`toren-split-row ${isReversed ? 'toren-split-row--reverse' : ''}`}
                >
                  {isReversed ? (
                    <>
                      {previewBlock}
                      {textBlock}
                    </>
                  ) : (
                    <>
                      {textBlock}
                      {previewBlock}
                    </>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section id="work" className="toren-section">
        <div className="toren-container">
          <div className="toren-section-header">
            <h2 className="toren-heading toren-section-title">SELECTED WORK</h2>
            <div className="toren-divider">
              <span className="toren-divider-line" />
            </div>
            <p className="toren-section-subtitle">
              Real-world software systems and web platforms engineered with clean architecture and
              dependable execution.
            </p>
          </div>

          <div className="toren-projects-grid">
            {TOREN_PROJECTS.map((project) => (
              <article key={project.id} className="toren-project-card">
                <div>
                  <div className="toren-project-thumb">
                    <img
                      src={PROJECT_IMAGES[project.id] || '/images/project-onbench.jpg'}
                      alt={`${project.title} preview`}
                      className="toren-project-img"
                    />
                  </div>
                  <div className="toren-project-cat">{project.category}</div>
                  <h3 className="toren-project-title">{project.title}</h3>
                  <p className="toren-project-desc">{project.description}</p>
                </div>
                <div>
                  <div className="toren-tech-list">
                    {project.technologies.map((tech) => (
                      <span key={tech} className="toren-tech-tag">
                        {tech}
                      </span>
                    ))}
                  </div>
                  <a href={project.href} className="btn btn-gold-outline">
                    DISCUSS SIMILAR PROJECT
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
