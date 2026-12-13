import { ABOUT, PROFILE } from '../data';

export const About = () => (
  <section id="about" className="section about-section">
    <div className="container">
      <div className="about-card">
        <div className="about-left">
          <h2 className="section-title">About Me</h2>
          <div className="about-visual">
            <figure>
              <img
                src="/about-portrait.webp"
                alt={`Portrait of ${PROFILE.name} in Kathmandu, Nepal`}
                decoding="async"
                width="1200"
                height="900"
              />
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
            <p key={p}>{p}</p>
          ))}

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
