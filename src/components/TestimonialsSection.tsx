import { TESTIMONIALS } from '../data/portfolioData';
export function TestimonialsSection() {
  return (
    <section
      id="testimonials"
      className="section section-paper cv-auto"
      aria-labelledby="testimonials-heading"
    >
      <div className="container">
        <div className="section-head">
          <div>
            <span className="eyebrow">
              <span className="live-dot" aria-hidden="true" />
              LinkedIn Recommendations
            </span>
            <h2 id="testimonials-heading" className="section-title">
              What Clients &amp; <span className="hl">Founders</span> Say.
            </h2>
            <p className="section-subtitle">
              Recommendations from business leaders and managers I&apos;ve partnered with.
            </p>
          </div>
        </div>

        <div className="testimonials-grid">
          {TESTIMONIALS.map((item) => (
            <article key={item.id} className="testi-card">
              <span className="testi-highlight">{item.highlight}</span>

              <blockquote className="testi-quote">&ldquo;{item.quote}&rdquo;</blockquote>

              <div className="testi-person">
                <img
                  src={item.image.src}
                  width={item.image.width}
                  height={item.image.height}
                  alt=""
                  loading="lazy"
                  decoding="async"
                />
                <p>
                  <strong>{item.name}</strong>
                  <span>{item.role}</span>
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
