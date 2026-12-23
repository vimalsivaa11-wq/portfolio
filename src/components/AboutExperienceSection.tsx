import { Award, MapPin, Users } from 'lucide-react';
import { ACHIEVEMENTS, EXPERIENCE, PROFILE } from '../data/portfolioData';

export function AboutExperienceSection() {
  return (
    <section id="about" className="section section-cream cv-auto" aria-labelledby="about-heading">
      <div className="container">
        <div className="section-head">
          <div>
            <span className="eyebrow">01 &amp; 04 · About &amp; Experience</span>
            <h2 id="about-heading" className="section-title">
              Strategy, Execution &amp; <span className="hl">Professional</span> Journey.
            </h2>
          </div>
        </div>

        <div className="about-grid">
          <div className="about-panel">
            <blockquote className="about-quote">&ldquo;{PROFILE.aboutHeadline}&rdquo;</blockquote>

            {PROFILE.aboutParagraphs.map((para) => (
              <p key={para} className="about-text">
                {para}
              </p>
            ))}

            <div className="achievements-stack">
              {ACHIEVEMENTS.map((ach, idx) => (
                <div className="achievement-card" key={ach.title}>
                  <div className="achievement-icon" aria-hidden="true">
                    {idx === 0 ? (
                      <Award size={19} strokeWidth={2.5} />
                    ) : (
                      <Users size={19} strokeWidth={2.5} />
                    )}
                  </div>
                  <div>
                    <h4>{ach.title}</h4>
                    <p>{ach.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="exp-stack" aria-label="Work experience timeline">
            {EXPERIENCE.map((job) => (
              <article
                key={job.company}
                className={`exp-card${job.current ? ' is-current' : ''}`}
              >
                <div className="exp-top">
                  <div>
                    <h3 className="exp-company">{job.company}</h3>
                    <p className="exp-role">{job.role}</p>
                  </div>
                  <span className="exp-period">{job.period}</span>
                </div>

                <span className="exp-loc">
                  <MapPin size={13} strokeWidth={2.5} aria-hidden="true" />
                  {job.location}
                </span>

                <p style={{ margin: '6px 0 0', fontSize: '0.94rem', fontWeight: 600 }}>
                  {job.summary}
                </p>

                <ul className="exp-list">
                  {job.highlights.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
