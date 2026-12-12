import { useState } from 'react';
import { NAV, PROFILE, SOCIALS } from '../data';

export const Contact = () => {
  const [sent, setSent] = useState(false);

  return (
    <>
      <section id="contact" className="contact-band">
        <h2>Get in Touch</h2>
        <p>
          {PROFILE.tagline}. {PROFILE.focus}.{' '}
          <a href={`mailto:${PROFILE.email}`} style={{ color: '#D99B38' }}>{PROFILE.email}</a>
        </p>
        <a className="btn btn-amber" href={`mailto:${PROFILE.email}`}>Contact Us</a>

        <form
          className="contact-form-card"
          onSubmit={(e) => { e.preventDefault(); setSent(true); }}
        >
          <div className="field">
            <label htmlFor="c-name">Full Name</label>
            <input id="c-name" name="name" type="text" placeholder="Your name" required />
          </div>
          <div className="field">
            <label htmlFor="c-email">Email Address</label>
            <input id="c-email" name="email" type="email" placeholder="you@example.com" required />
          </div>
          <div className="field">
            <label htmlFor="c-msg">How can I help?</label>
            <textarea id="c-msg" name="message" placeholder="How can I help?" required />
          </div>
          <button className="btn" type="submit" style={{ justifyContent: 'center' }}>
            {sent ? 'Ready — email me directly to send' : 'Send Message'}
          </button>
          {sent && (
            <p className="form-note">
              This form has no backend yet. Email me directly at {PROFILE.email}.
            </p>
          )}
        </form>
      </section>

      <footer className="site-footer">
        <div className="container">
          <div className="footer-brand">
            <div className="footer-avatar" aria-hidden="true">{PROFILE.initials}</div>
            <h2>{PROFILE.name}</h2>
            <p>{PROFILE.role}</p>
          </div>

          <nav className="footer-links" aria-label="Footer">
            {NAV.map((l) => (
              <a key={l.label} href={l.href}>{l.label}</a>
            ))}
            <a href={PROFILE.resume} target="_blank" rel="noreferrer">Resume</a>
          </nav>
        </div>

        <div className="container footer-bottom">
          <span>{PROFILE.name} © Copyright 2026. All rights reserved.</span>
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
        </div>
      </footer>
    </>
  );
};
