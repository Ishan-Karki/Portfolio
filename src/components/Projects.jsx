import { PROJECTS } from '../data';
import { Carousel, Card, UpcomingCard } from './ui/apple-cards-carousel';

const ProjectDetails = ({ project }) => (
  <div className="ac-details">
    <p className="ac-details-text">
      <strong>{project.highlight}</strong> {project.text}
    </p>

    {project.tags?.length > 0 && (
      <div className="ac-details-block">
        <p className="ac-details-label">Tech stack</p>
        <div className="tags">
          {project.tags.map((tag) => <span className="tag" key={tag}>{tag}</span>)}
        </div>
      </div>
    )}

    <div className="ac-details-actions">
      {project.live && (
        <a className="btn btn-dark btn-sm" href={project.live} target="_blank" rel="noreferrer">
          <span className="btn-ico" aria-hidden="true"><iconify-icon icon="ph:arrow-up-right-bold"></iconify-icon></span>
          View Project
        </a>
      )}
      {project.github && (
        <a className="text-link" href={project.github} target="_blank" rel="noreferrer">
          GitHub
          <iconify-icon icon="ph:arrow-up-right-bold"></iconify-icon>
        </a>
      )}
    </div>
  </div>
);

const cards = PROJECTS.map((project, index) =>
  project.isUpcoming ? (
    <UpcomingCard key={project.title} card={project} />
  ) : (
    <Card
      key={project.title}
      index={index}
      card={{
        src: project.image,
        alt: project.imageAlt,
        title: project.title,
        category: project.kicker,
        headline: `${project.highlight} ${project.text}`,
        tags: project.tags,
        content: <ProjectDetails project={project} />,
      }}
    />
  ),
);

export const Projects = () => (
  <section id="projects" className="section projects-section">
    <div className="container">
      <div className="section-head center">
        <span className="kicker">Selected work</span>
        <h2 className="section-title">My Work</h2>
        <p className="section-sub">A glimpse of what I have been creating.</p>
      </div>

      <Carousel items={cards} />
    </div>
  </section>
);
