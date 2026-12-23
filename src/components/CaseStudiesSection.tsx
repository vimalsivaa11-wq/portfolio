import { useState } from 'react';
import { ArrowUpRight, ZoomIn } from 'lucide-react';
import { CASE_STUDIES, type CaseCategory, type CaseStudy } from '../data/portfolioData';
import { AnimatedNumber } from './AnimatedNumber';

type FilterKey = 'all' | CaseCategory;

const TABS: { key: FilterKey; label: string; count: number }[] = [
  { key: 'all', label: 'All Case Studies', count: CASE_STUDIES.length },
  {
    key: 'meta',
    label: 'Meta Ads',
    count: CASE_STUDIES.filter((c) => c.category === 'meta').length,
  },
  {
    key: 'google',
    label: 'Google Ads',
    count: CASE_STUDIES.filter((c) => c.category === 'google').length,
  },
  {
    key: 'seo',
    label: 'SEO & AEO',
    count: CASE_STUDIES.filter((c) => c.category === 'seo').length,
  },
];

type Props = {
  onSelectCase: (study: CaseStudy, initialProofIdx?: number) => void;
};

export function CaseStudiesSection({ onSelectCase }: Props) {
  const [active, setActive] = useState<FilterKey>('all');

  const visible =
    active === 'all' ? CASE_STUDIES : CASE_STUDIES.filter((c) => c.category === active);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    const idx = TABS.findIndex((t) => t.key === active);
    const nextIdx =
      e.key === 'ArrowRight'
        ? (idx + 1) % TABS.length
        : (idx - 1 + TABS.length) % TABS.length;
    setActive(TABS[nextIdx].key);
    const btn = document.getElementById(`tab-${TABS[nextIdx].key}`);
    btn?.focus();
  };

  return (
    <section id="work" className="section cv-auto" aria-labelledby="work-heading">
      <div className="container">
        <div className="section-head">
          <div>
            <span className="eyebrow">
              <span className="live-dot" aria-hidden="true" />
              Campaign Proof Vault · 18 Screenshots
            </span>
            <h2 id="work-heading" className="section-title">
              Real Campaigns. <span className="hl">Verified</span> Results.
            </h2>
            <p className="section-subtitle">
              Every card pairs the strategy behind the campaign with the actual dashboard or Google
              SERP screenshot. Click any case study to inspect full results and proof.
            </p>
          </div>
        </div>

        <div
          className="tablist"
          role="tablist"
          aria-label="Filter case studies by channel"
          onKeyDown={handleKeyDown}
        >
          {TABS.map((tab) => {
            const isSelected = active === tab.key;
            return (
              <button
                key={tab.key}
                id={`tab-${tab.key}`}
                type="button"
                role="tab"
                className="tab-btn"
                aria-selected={isSelected}
                tabIndex={isSelected ? 0 : -1}
                onClick={() => setActive(tab.key)}
              >
                {tab.label}
                <span className="tab-count">{tab.count}</span>
              </button>
            );
          })}
        </div>

        <div
          role="tabpanel"
          aria-labelledby={`tab-${active}`}
          className="cases-grid"
        >
          {visible.map((study, index) => {
            const primary = study.proofs[0];
            const extraProofs = study.proofs.slice(1);
            const isFeatured = index === 1 || study.category === 'seo';

            return (
              <article
                key={study.id}
                className={`case-card${isFeatured && index % 3 === 1 ? ' featured-cream' : ''}`}
              >
                <div className="case-card-media">
                  <button
                    type="button"
                    className="case-card-img-btn"
                    onClick={() => onSelectCase(study, 0)}
                    aria-label={`Inspect ${study.title} proof screenshot`}
                  >
                    <img
                      src={primary.thumb.src}
                      width={primary.thumb.width}
                      height={primary.thumb.height}
                      alt={`${study.title} — ${primary.label}`}
                      loading="lazy"
                      decoding="async"
                    />
                  </button>

                  {extraProofs.length > 0 && (
                    <div className="phase-thumbs" aria-label="Additional campaign phases">
                      {extraProofs.map((proof, pIdx) => (
                        <button
                          key={proof.label}
                          type="button"
                          className="phase-thumb-btn"
                          onClick={() => onSelectCase(study, pIdx + 1)}
                          aria-label={`Inspect ${proof.label}`}
                        >
                          <img
                            src={proof.thumb.src}
                            width={proof.thumb.width}
                            height={proof.thumb.height}
                            alt={`${study.title} — ${proof.label}`}
                            loading="lazy"
                            decoding="async"
                          />
                          <span>{proof.label}</span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                <div className="case-card-body">
                  <div className="case-meta-row">
                    <span className={`channel-badge ${study.category}`}>
                      {study.channelLabel}
                    </span>
                    <span className="case-loc">{study.location}</span>
                  </div>

                  <h3 className="case-title">{study.title}</h3>

                  <div className="case-metrics-box">
                    <div className="case-big-metric">
                      <strong>
                        <AnimatedNumber value={study.headlineMetric} duration={1100} />
                      </strong>
                      <span>{study.headlineMetricLabel}</span>
                    </div>
                    <div className="case-sec-metrics">
                      {study.secondaryMetrics.map((m) => (
                        <div className="case-sec-row" key={m.label}>
                          <span>{m.label}</span>
                          <b>{m.value}</b>
                        </div>
                      ))}
                    </div>
                  </div>

                  <p className="case-excerpt">{study.impactNote}</p>

                  <div className="case-card-footer">
                    <span className="case-loc" style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                      <ZoomIn size={14} strokeWidth={2.5} aria-hidden="true" />
                      {study.proofs.length > 1
                        ? `${study.proofs.length} Proof Screens`
                        : study.industry}
                    </span>
                    <button
                      type="button"
                      className="case-open-btn"
                      onClick={() => onSelectCase(study, 0)}
                    >
                      View Case Study
                      <ArrowUpRight size={14} strokeWidth={2.8} aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
