import { useState } from 'react';
import { PROJECTS } from '../data';

export const Projects = () => {
  const [index, setIndex] = useState(0);
  const total = PROJECTS.length;
  const project = PROJECTS[index];

  return (
    <section id="projects" className="section projects-section">
      <div className="container">
        <div className="section-head center">
          <span className="kicker">Selected work</span>
          <h2 className="section-title">My Work</h2>
          <p className="section-sub">A glimpse of what I have been creating.</p>
        </div>

        <div className="projects-head">
          <p className="kicker">{project.kicker}</p>
          <div className="arrow-controls" aria-label="Project navigation">
            <button type="button" className="arrow-btn" aria-label="Previous project" disabled={index === 0} onClick={() => setIndex((i) => Math.max(0, i - 1))}>
              <iconify-icon icon="ph:caret-left-bold"></iconify-icon>
            </button>
            <button type="button" className="arrow-btn" aria-label="Next project" disabled={index >= total - 1} onClick={() => setIndex((i) => Math.min(total - 1, i + 1))}>
              <iconify-icon icon="ph:caret-right-bold"></iconify-icon>
            </button>
          </div>
        </div>

        <div className="project-grid">
          <article className={`project-card${project.spotlight ? ' is-spotlight' : ''}`}>
            <div className="project-media">
              <img src={project.image} alt={project.imageAlt} loading="lazy" />
            </div>
            <div className="project-body">
              <h3 className="project-title">{project.title}</h3>
              <p className="project-text">
                <strong>{project.highlight}</strong> {project.text}
              </p>
              <div className="tags">
                {project.tags.map((t) => <span className="tag" key={t}>{t}</span>)}
              </div>
              <div className="project-actions">
                <a className="btn btn-dark btn-sm" href={project.live} target="_blank" rel="noreferrer">
                  <span className="btn-ico" aria-hidden="true"><iconify-icon icon="ph:arrow-up-right-bold"></iconify-icon></span>
                  View Project
                </a>
                <a className="text-link" href={project.github} target="_blank" rel="noreferrer">
                  GitHub
                  <iconify-icon icon="ph:arrow-up-right-bold"></iconify-icon>
                </a>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
};
