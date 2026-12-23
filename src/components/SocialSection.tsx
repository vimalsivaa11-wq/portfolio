import { ZoomIn } from 'lucide-react';
import { SOCIAL_SHOWCASES } from '../data/portfolioData';
import { AnimatedNumber } from './AnimatedNumber';
import type { LightboxItem } from './ImageLightbox';

type Props = {
  onZoom: (item: LightboxItem) => void;
};

export function SocialSection({ onZoom }: Props) {
  return (
    <section id="social" className="section section-paper cv-auto" aria-labelledby="social-heading">
      <div className="container">
        <div className="section-head">
          <div>
            <span className="eyebrow">Social Media Management</span>
            <h2 id="social-heading" className="section-title">
              Accounts Built for <span className="hl">Reach &amp; Authority</span>.
            </h2>
            <p className="section-subtitle">
              Real Instagram accounts managed end-to-end across hospitality, healthcare, and
              international creator brands — click any phone preview to inspect closely.
            </p>
          </div>
        </div>

        <div className="social-grid">
          {SOCIAL_SHOWCASES.map((account) => (
            <article key={account.id} className="social-card">
              <button
                type="button"
                className="social-phone-stage"
                onClick={() =>
                  onZoom({
                    title: `${account.brand} (${account.handle})`,
                    subtitle: `${account.location} · ${account.views30d} views in 30 days`,
                    image: account.full,
                  })
                }
                aria-label={`Inspect ${account.brand} Instagram mockup`}
              >
                <span className="social-views-pill">{account.views30d} views / 30d</span>
                <img
                  src={account.full.src}
                  width={account.full.width}
                  height={account.full.height}
                  style={{ '--cut': account.previewRatio } as React.CSSProperties}
                  alt={`${account.brand} Instagram profile (${account.handle}) showing ${account.followers} followers and ${account.views30d} views`}
                  loading="lazy"
                  decoding="async"
                />
              </button>

              <div className="social-card-body">
                <span className="social-handle">
                  {account.handle} · {account.location}
                </span>
                <h3 className="social-brand">{account.brand}</h3>

                <div className="social-kpis">
                  <div className="social-kpi">
                    <strong>
                      <AnimatedNumber value={account.posts} duration={950} />
                    </strong>
                    <span>Posts</span>
                  </div>
                  <div className="social-kpi">
                    <strong>
                      <AnimatedNumber value={account.followers} duration={1150} />
                    </strong>
                    <span>Followers</span>
                  </div>
                  <div className="social-kpi">
                    <strong>
                      <AnimatedNumber value={account.views30d} duration={1250} />
                    </strong>
                    <span>30d Views</span>
                  </div>
                </div>

                <p className="social-summary">{account.summary}</p>
                <div
                  style={{
                    marginTop: 14,
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 6,
                    fontSize: '0.78rem',
                    fontWeight: 900,
                  }}
                >
                  <ZoomIn size={14} strokeWidth={2.6} aria-hidden="true" />
                  Tap preview for full-size snapshot
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
