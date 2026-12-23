import {
  BarChart3,
  Check,
  MailCheck,
  Megaphone,
  PenTool,
  SearchCheck,
  Share2,
} from 'lucide-react';
import { SERVICES } from '../data/portfolioData';

const ICON_MAP = {
  bars: Megaphone,
  rank: SearchCheck,
  chat: Share2,
  flow: MailCheck,
  highlight: PenTool,
  pulse: BarChart3,
};

const TAG_MAP = {
  bars: 'Paid Growth',
  rank: 'SEO · AEO · GEO',
  chat: 'Brand & Reels',
  flow: 'Automation',
  highlight: 'Story & Copy',
  pulse: 'CRO & GA4',
};

export function ServicesSection() {
  return (
    <section id="services" className="section cv-auto" aria-labelledby="services-heading">
      <div className="container">
        <div className="section-head">
          <div>
            <span className="eyebrow">03 · Services &amp; Expertise</span>
            <h2 id="services-heading" className="section-title">
              Full-Funnel Growth — <span className="hl">What I Do</span>
            </h2>
            <p className="section-subtitle">
              From acquiring high-intent demand with paid media and SEO to converting and retaining
              audiences through social media, email automation, and analytics.
            </p>
          </div>
        </div>

        <div className="services-grid">
          {SERVICES.map((service, idx) => {
            const Icon = ICON_MAP[service.visual];
            return (
              <article key={service.id} className="service-card">
                <div className="service-visual" aria-hidden="true">
                  <div className="service-icon-box">
                    <Icon size={26} strokeWidth={2.5} color="#111" />
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 8 }}>
                    <span className="service-tag">{TAG_MAP[service.visual]}</span>
                    <div className="service-mini-bars">
                      <i style={{ height: `${28 + ((idx * 11) % 24)}%` }} />
                      <i style={{ height: `${48 + ((idx * 9) % 20)}%` }} />
                      <i style={{ height: `${68 + ((idx * 7) % 16)}%` }} />
                      <i className="hi" style={{ height: '95%' }} />
                    </div>
                  </div>
                </div>

                <h3 className="service-title">{service.title}</h3>
                <p className="service-desc">{service.description}</p>

                <ul className="service-list">
                  {service.items.map((item) => (
                    <li key={item}>
                      <span className="service-check" aria-hidden="true">
                        <Check size={11} strokeWidth={3.2} color="#111" />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
