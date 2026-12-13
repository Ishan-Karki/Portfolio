import { useState } from 'react';
import { NAV, PROFILE, SOCIALS } from '../data';
import { ThemeToggle } from './ThemeToggle';

export const Contact = () => {
  const [sent, setSent] = useState(false);

  return (
    <section id="contact" className="contact-wrap">
      <div className="container">
        <div className="contact-panel">
          <h2>Get in touch</h2>
          <span className="status-pill">
            <span className="status-dot" aria-hidden="true"></span>
            {PROFILE.tagline}
          </span>
          <p className="contact-lead">
            {PROFILE.focus}.{' '}
            <a href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a>
          </p>

          <div className="contact-socials">
            {SOCIALS.map((s) => (
              <a
                key={s.label}
                href={s.href}
                {...(s.href.startsWith('http') ? { target: '_blank', rel: 'noreferrer' } : {})}
              >
                <iconify-icon icon={s.icon} aria-hidden="true"></iconify-icon>
                {s.label}
              </a>
            ))}
          </div>

          <form
            className="contact-form-card"
            onSubmit={(e) => { e.preventDefault(); setSent(true); }}
          >
            <div className="field-row">
              <div className="field">
                <label htmlFor="c-name">Full Name</label>
                <input id="c-name" name="name" type="text" placeholder="Your name" required />
              </div>
              <div className="field">
                <label htmlFor="c-email">Email Address</label>
                <input id="c-email" name="email" type="email" placeholder="you@example.com" required />
              </div>
            </div>
            <div className="field">
              <label htmlFor="c-msg">How can I help?</label>
              <textarea id="c-msg" name="message" placeholder="How can I help?" required />
            </div>
            <button className="form-submit" type="submit">
              {sent ? 'Ready — email me directly to send' : 'Send Message'}
            </button>
            {sent && (
              <p className="form-note">
                This form has no backend yet. Email me directly at {PROFILE.email}.
              </p>
            )}
          </form>

          <footer className="site-footer">
            <div className="footer-top">
              <div className="footer-brand">
                <div className="footer-avatar" aria-hidden="true">{PROFILE.initials}</div>
                <div>
                  <h2>{PROFILE.name}</h2>
                  <p>{PROFILE.location}</p>
                </div>
              </div>
              <nav className="footer-links" aria-label="Footer">
                {NAV.map((l) => (
                  <a key={l.label} href={l.href}>{l.label}</a>
                ))}
                <a href={PROFILE.resume} target="_blank" rel="noreferrer">Resume</a>
              </nav>
            </div>

            <div className="footer-bottom">
              <div className="footer-meta">
                <span>{PROFILE.name} © Copyright 2026. All rights reserved.</span>
                <span>{PROFILE.heroLine}</span>
              </div>
              <div className="footer-controls">
                <div className="footer-socials">
                  {SOCIALS.map((s) => (
                    <a
                      key={s.label}
                      href={s.href}
                      aria-label={s.label}
                      {...(s.href.startsWith('http') ? { target: '_blank', rel: 'noreferrer' } : {})}
                    >
                      <iconify-icon icon={s.icon}></iconify-icon>
                    </a>
                  ))}
                </div>
                <ThemeToggle className="foot" />
              </div>
            </div>
          </footer>
        </div>
      </div>
    </section>
  );
};
