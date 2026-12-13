import { ABOUT, PROFILE } from '../data';

export const About = () => (
  <section id="about" className="section about-section">
    <div className="container">
      <div className="about-card">
        <div className="about-left">
          <h2 className="section-title">About Me</h2>
          <div className="about-visual">
            <figure>
              <img src="/about-visual.jpg" alt={`${PROFILE.name} workspace visual`} loading="lazy" />
              <figcaption>
                <span>{PROFILE.name}</span>
                <span>{PROFILE.location}</span>
              </figcaption>
            </figure>
          </div>
        </div>

        <div className="about-copy">
          <p className="about-lede">{ABOUT.heading}</p>
          {ABOUT.paragraphs.map((p) => (
            <p key={p.lead}>
              {p.text}
              <strong>{p.lead}</strong>
              {p.tail}
            </p>
          ))}

          <div className="cert-box">
            <div>
              <h3>{ABOUT.certification.title}</h3>
              <p>{ABOUT.certification.text}</p>
            </div>
            <a className="cert-link" href={ABOUT.certification.href} target="_blank" rel="noreferrer">
              Verify
              <iconify-icon icon="ph:arrow-up-right-bold"></iconify-icon>
            </a>
          </div>

          <div className="about-actions">
            <a className="btn btn-dark" href={PROFILE.resume} target="_blank" rel="noreferrer">
              <span className="btn-ico" aria-hidden="true"><iconify-icon icon="ph:download-simple-bold"></iconify-icon></span>
              Download My CV
            </a>
            <a className="btn btn-ghost" href={`mailto:${PROFILE.email}`}>
              <span className="btn-ico" aria-hidden="true"><iconify-icon icon="ph:envelope-simple-bold"></iconify-icon></span>
              Email Me
            </a>
          </div>
        </div>
      </div>
    </div>
  </section>
);
