import { PERFORMANCE_HIGHLIGHTS } from '../data/portfolioData';
import { AnimatedNumber } from './AnimatedNumber';
import { ChannelBarsCard } from './ChannelBarsCard';

export function PerformanceStrip() {
  return (
    <section id="results" className="section section-cream" aria-labelledby="results-heading">
      <div className="container">
        <div className="section-head" style={{ marginBottom: 28 }}>
          <div>
            <span className="eyebrow">02 · Performance Highlights</span>
            <h2 id="results-heading" className="section-title">
              Marketing That Delivers <span className="hl">Measurable</span> Results.
            </h2>
          </div>
        </div>

        <div className="stats-grid">
          {PERFORMANCE_HIGHLIGHTS.map((stat, idx) => (
            <div
              key={stat.label}
              className={`stat-card${
                stat.accent === 'yellow'
                  ? ' is-yellow'
                  : stat.accent === 'dark'
                    ? ' is-dark'
                    : ''
              }`}
            >
              <div className="stat-num">
                <AnimatedNumber value={stat.value} duration={1100 + idx * 140} />
              </div>
              <div>
                <h3 className="stat-label">{stat.label}</h3>
                <p className="stat-detail">{stat.detail}</p>
              </div>
            </div>
          ))}
        </div>

        <ChannelBarsCard />
      </div>
    </section>
  );
}
