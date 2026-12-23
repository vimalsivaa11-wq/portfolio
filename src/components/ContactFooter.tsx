import { useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export function ContactFooter() {
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [goal, setGoal] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const copyValue = async (field: 'email' | 'phone', value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      window.setTimeout(() => setCopiedField(null), 2000);
    } catch {
      // Clipboard API unavailable; silent fallback
    }
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `Growth Marketing Inquiry${name ? ` from ${name}` : ''}`,
    );
    const body = encodeURIComponent(
      `Hi Vimalsiva,\n\nName: ${name}\nEmail: ${email}\n\nGoal / Project Details:\n${goal}\n`,
    );
    setSubmitted(true);
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
  };

  return (
    <>
      <section id="contact" className="section section-yellow" aria-labelledby="contact-heading">
        <div className="container contact-grid">
          <div className="contact-card">
            <span className="eyebrow">11 · Contact</span>
            <h2 id="contact-heading" className="section-title" style={{ marginBottom: 14 }}>
              Let&apos;s Build Something That <span className="hl">Grows</span>.
            </h2>
            <p style={{ margin: 0, color: '#333', fontWeight: 600 }}>
              Looking for a growth-focused digital marketer who understands strategy, execution,
              analytics, and performance? I&apos;m ready to connect with businesses, SaaS companies,
              startups, and marketing teams.
            </p>

            <div className="contact-methods">
              <div className="contact-row">
                <div className="contact-row-left">
                  <span className="contact-icon" aria-hidden="true">
                    <Mail size={18} strokeWidth={2.5} />
                  </span>
                  <div>
                    <small>Email</small>
                    <a href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a>
                  </div>
                </div>
                <button
                  type="button"
                  className="copy-btn"
                  onClick={() => copyValue('email', PROFILE.email)}
                >
                  {copiedField === 'email' ? (
                    <>
                      <Check size={13} strokeWidth={2.8} />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy size={13} strokeWidth={2.5} />
                      Copy
                    </>
                  )}
                </button>
              </div>

              <div className="contact-row">
                <div className="contact-row-left">
                  <span className="contact-icon" aria-hidden="true">
                    <Phone size={18} strokeWidth={2.5} />
                  </span>
                  <div>
                    <small>Phone</small>
                    <a href={PROFILE.phoneHref}>{PROFILE.phone}</a>
                  </div>
                </div>
                <button
                  type="button"
                  className="copy-btn"
                  onClick={() => copyValue('phone', PROFILE.phone)}
                >
                  {copiedField === 'phone' ? (
                    <>
                      <Check size={13} strokeWidth={2.8} />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy size={13} strokeWidth={2.5} />
                      Copy
                    </>
                  )}
                </button>
              </div>

              <div className="contact-row">
                <div className="contact-row-left">
                  <span className="contact-icon" aria-hidden="true">
                    <MapPin size={18} strokeWidth={2.5} />
                  </span>
                  <div>
                    <small>Location</small>
                    <span className="val">{PROFILE.location}</span>
                  </div>
                </div>
              </div>

              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-dark-on-light"
                style={{ width: '100%', justifyContent: 'space-between' }}
              >
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                  <Linkedin size={18} strokeWidth={2.5} aria-hidden="true" />
                  Connect on LinkedIn
                </span>
                <ArrowUpRight size={18} strokeWidth={2.5} aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="contact-card">
            <span className="eyebrow eyebrow-light">Start a Conversation</span>
            <h3 style={{ margin: '0 0 14px', fontSize: '1.5rem', fontWeight: 900 }}>
              Send a Quick Brief
            </h3>

            <form className="form-grid" onSubmit={handleSubmit}>
              <div className="form-field">
                <label htmlFor="contact-name">Your Name</label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  placeholder="e.g. Arjun Kumar"
                  autoComplete="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>

              <div className="form-field">
                <label htmlFor="contact-email">Work Email</label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  placeholder="you@company.com"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>

              <div className="form-field">
                <label htmlFor="contact-goal">What do you want to grow?</label>
                <textarea
                  id="contact-goal"
                  rows={4}
                  required
                  placeholder="Tell me about your leads, Meta/Google Ads, SEO, or SaaS growth goal..."
                  value={goal}
                  onChange={(e) => setGoal(e.target.value)}
                />
              </div>

              <button type="submit" className="btn btn-dark-on-light">
                Open Email Draft
                <Send size={16} strokeWidth={2.5} aria-hidden="true" />
              </button>

              {submitted && (
                <p className="form-note" role="status">
                  Draft ready! Your default mail app should open addressed to {PROFILE.email}.
                </p>
              )}
            </form>
          </div>
        </div>
      </section>

      <footer className="footer">
        <div className="container">
          <div className="footer-grid">
            <div>
              <a href="#top" className="brand" style={{ color: '#fff' }}>
                <span className="brand-mark" style={{ color: '#111', boxShadow: '3px 3px 0 #fff' }}>
                  {PROFILE.monogram}
                </span>
                <span>{PROFILE.name}</span>
              </a>
              <p style={{ margin: '14px 0 0', color: '#d9d9d9', maxWidth: '34ch', fontSize: '0.92rem' }}>
                Growth &amp; Performance Marketer helping businesses, startups, and SaaS teams turn
                digital strategies into measurable revenue.
              </p>
              <div className="footer-socials">
                <a
                  className="social-sq"
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn profile"
                >
                  <Linkedin size={20} strokeWidth={2.4} />
                </a>
                <a
                  className="social-sq"
                  href={`mailto:${PROFILE.email}`}
                  aria-label="Email Vimalsiva A"
                >
                  <Mail size={20} strokeWidth={2.4} />
                </a>
                <a
                  className="social-sq"
                  href={PROFILE.phoneHref}
                  aria-label="Call Vimalsiva A"
                >
                  <Phone size={20} strokeWidth={2.4} />
                </a>
              </div>
            </div>

            <div>
              <h3 className="footer-col-title">Portfolio</h3>
              <ul className="footer-links">
                <li><a href="#results">Performance Highlights</a></li>
                <li><a href="#work">Case Studies (16)</a></li>
                <li><a href="#social">Social Media Growth</a></li>
                <li><a href="#testimonials">LinkedIn Proof</a></li>
              </ul>
            </div>

            <div>
              <h3 className="footer-col-title">Capabilities</h3>
              <ul className="footer-links">
                <li><a href="#services">Performance Marketing</a></li>
                <li><a href="#services">SEO, AEO &amp; GEO</a></li>
                <li><a href="#services">Social &amp; Content</a></li>
                <li><a href="#skills">Tools &amp; AI Stack</a></li>
              </ul>
            </div>

            <div>
              <h3 className="footer-col-title">Contact</h3>
              <ul className="footer-links">
                <li><a href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a></li>
                <li><a href={PROFILE.phoneHref}>{PROFILE.phone}</a></li>
                <li><span style={{ color: '#d9d9d9', fontSize: '0.92rem', fontWeight: 700 }}>{PROFILE.location}</span></li>
              </ul>
            </div>
          </div>

          <div className="footer-bottom">
            <span>© {new Date().getFullYear()} {PROFILE.name}. All rights reserved.</span>
          </div>
        </div>
      </footer>
    </>
  );
}
