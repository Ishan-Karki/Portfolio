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
          <p>{ABOUT.text}</p>
        </div>
      </div>
    </div>
  </section>
);
