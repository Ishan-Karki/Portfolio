import { MILESTONES } from '../data';

export const Milestones = () => (
  <section id="milestones" className="section milestones-section">
    <div className="container">
      <div className="section-head">
        <div className="milestone-icon" aria-hidden="true">
          <iconify-icon icon="ph:trophy-bold"></iconify-icon>
        </div>
        <h2 className="section-title">Milestones</h2>
      </div>

      <div className="milestone-grid">
        {MILESTONES.map((m) => (
          <article className="milestone-card" key={m.title}>
            <div className="milestone-mark" aria-hidden="true">{m.mark}</div>
            <h3>{m.title}</h3>
            <p>{m.text}</p>
            <a
              className="text-link"
              href={m.href}
              {...(m.href.startsWith('http') ? { target: '_blank', rel: 'noreferrer' } : {})}
            >
              {m.linkLabel}
              <iconify-icon icon="ph:arrow-right-bold"></iconify-icon>
            </a>
          </article>
        ))}
      </div>

      <div className="dots" aria-hidden="true">
        <span className="active"></span>
        <span></span>
      </div>
    </div>
  </section>
);
