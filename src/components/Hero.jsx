import { PROFILE } from '../data';

export const Hero = () => (
  <section id="home" className="hero-banner">
    <div className="hero-bg" aria-hidden="true">
      <img src="/hero-workspace.jpg" alt="" />
    </div>
    <div className="container">
      <div className="hero-badge" aria-hidden="true">{PROFILE.initials}</div>
      <h1 className="hero-name">{PROFILE.name}</h1>
      <p className="hero-role">{PROFILE.role}</p>
      <p className="hero-focus">{PROFILE.focus}</p>
      <div className="hero-actions">
        <a className="btn btn-amber" href="#projects">View Projects</a>
        <a className="btn btn-ghost-light" href={PROFILE.resume} target="_blank" rel="noreferrer">Download My CV</a>
      </div>
    </div>
  </section>
);
