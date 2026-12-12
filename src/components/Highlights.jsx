import { HIGHLIGHTS } from '../data';

export const Highlights = () => (
  <section id="highlights" className="section highlights-section">
    <div className="container">
      <div className="section-head">
        <h2 className="section-title">Highlights</h2>
      </div>

      <div className="highlight-grid">
        {HIGHLIGHTS.map((h) => {
          const inner = (
            <>
              <div className={`highlight-art ${h.artClass}`} aria-hidden="true">
                <iconify-icon icon={h.art}></iconify-icon>
              </div>
              <div className="highlight-body">
                <span className="date-pill">{h.date}</span>
                <h3>{h.title}</h3>
                <p>{h.text}</p>
              </div>
            </>
          );
          return h.href ? (
            <a
              key={h.title}
              className="highlight-card"
              href={h.href}
              style={{ textDecoration: 'none' }}
              {...(h.href.startsWith('http') ? { target: '_blank', rel: 'noreferrer' } : {})}
            >
              {inner}
            </a>
          ) : (
            <article className="highlight-card" key={h.title}>{inner}</article>
          );
        })}
      </div>

      <div className="center-action">
        <a className="btn" href="#projects">Show All</a>
      </div>
    </div>
  </section>
);
