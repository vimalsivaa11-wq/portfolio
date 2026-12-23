import { ArrowDownRight, ArrowUpRight, MapPin, TrendingUp, Zap } from 'lucide-react';
import { img, PROFILE } from '../data/portfolioData';
import { AnimatedNumber } from './AnimatedNumber';
import { TypedName } from './TypedName';

export function Hero() {
  const portrait480 = img('profile_480');
  const portrait800 = img('profile_800');

  return (
    <section id="top" className="hero" aria-label="Introduction">
      <div className="hero-bg-dots" aria-hidden="true" />
      <div className="container hero-grid">
        <div>
          <span className="eyebrow eyebrow-available">
            <span className="live-dot live-dot-red" aria-hidden="true" />
            {PROFILE.availability}
          </span>

          <h1 className="hero-title">
            Driving Growth With{' '}
            <span className="hero-accent">Data-Driven</span> Marketing.
            <br />
            <span className="hero-name-tag">
              <TypedName text={PROFILE.name} />
            </span>
          </h1>

          <p className="hero-lead">
            <strong>{PROFILE.role}</strong> — {PROFILE.summary}
          </p>

          <div className="hero-cta-row">
            <a href="#work" className="btn btn-dark">
              Explore My Work
              <ArrowDownRight size={18} strokeWidth={2.6} aria-hidden="true" />
            </a>
            <a href="#contact" className="btn btn-white">
              Let&apos;s Connect
              <ArrowUpRight size={18} strokeWidth={2.6} aria-hidden="true" />
            </a>
          </div>

          <div className="hero-meta-pills">
            <span className="hero-meta-pill">
              <MapPin size={14} strokeWidth={2.6} aria-hidden="true" />
              Coimbatore, India
            </span>
            <span className="hero-meta-pill">
              <TrendingUp size={14} strokeWidth={2.6} aria-hidden="true" />
              Meta Ads · Google Ads · SEO / AEO
            </span>
          </div>
        </div>

        <div className="hero-card-wrap">
          <div className="float-sticker float-sticker-top" aria-hidden="true">
            <Zap size={15} strokeWidth={2.6} />
            4.5x Avg ROAS
          </div>
          <div className="float-sticker float-sticker-bottom" aria-hidden="true">
            <TrendingUp size={15} strokeWidth={2.6} />
            +60% Organic Traffic
          </div>

          <div className="hero-card">
            <div className="hero-card-top">
              <span>vimalsiva.growth / profile</span>
              <span className="hero-card-live">
                <span className="live-dot" aria-hidden="true" />
                Verified Proof
              </span>
            </div>

            <div className="hero-portrait-stage">
              <img
                src={portrait800.src}
                srcSet={`${portrait480.src} 480w, ${portrait800.src} 800w`}
                sizes="(max-width: 768px) 320px, 340px"
                width={portrait800.width}
                height={portrait800.height}
                alt="Portrait of Vimalsiva A, Growth and Performance Marketer"
                className="hero-portrait"
                fetchPriority="high"
                decoding="async"
              />
            </div>

            <div className="hero-card-footer">
              <div className="hero-mini-stat">
                <strong>
                  <AnimatedNumber value="₹2L+" duration={1050} />
                </strong>
                <span>Ad Spend</span>
              </div>
              <div className="hero-mini-stat">
                <strong>
                  <AnimatedNumber value="5,000+" duration={1250} />
                </strong>
                <span>Leads</span>
              </div>
              <div className="hero-mini-stat">
                <strong>
                  <AnimatedNumber value="₹50" duration={950} />
                </strong>
                <span>Avg CPL</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
