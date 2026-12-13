import { PROFILE } from '../data';

const heroParts = PROFILE.heroLine.split('•').map((p) => p.trim()).filter(Boolean);
const heroLead = heroParts.slice(0, -1).join(' • ');
const heroAccent = heroParts[heroParts.length - 1];
const heroTags = PROFILE.role.split('•').map((t) => t.trim()).filter(Boolean);

export const Hero = () => (
  <section id="home" className="hero">
    <div className="hero-bg" aria-hidden="true">
      <img src="/hero-workspace.jpg" alt="" />
    </div>
    <div className="container">
      <p className="hero-eyebrow">{PROFILE.location}</p>
      <h1 className="hero-title">
        <span className="line">{heroLead}</span>
        <em>{heroAccent}</em>
      </h1>
      <p className="hero-sub">{PROFILE.focus}</p>
      <div className="hero-tags">
        {heroTags.map((tag) => <span key={tag}>{tag}</span>)}
      </div>
      <div className="hero-actions">
        <a className="btn btn-dark" href="#projects">
          <span className="btn-ico" aria-hidden="true"><iconify-icon icon="ph:squares-four-bold"></iconify-icon></span>
          Projects
        </a>
        <a className="btn btn-light" href={PROFILE.resume} target="_blank" rel="noreferrer">
          <span className="btn-ico" aria-hidden="true"><iconify-icon icon="ph:download-simple-bold"></iconify-icon></span>
          Resume
        </a>
        <a className="btn btn-light" href={`mailto:${PROFILE.email}`}>
          <span className="btn-ico" aria-hidden="true"><iconify-icon icon="ph:envelope-simple-bold"></iconify-icon></span>
          Contact
        </a>
      </div>
      <a className="hero-scroll" href="#about" aria-label="Scroll to About">
        <iconify-icon icon="ph:arrow-down-bold"></iconify-icon>
      </a>
    </div>
  </section>
);
