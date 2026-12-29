import React from 'react';
import { ExternalLink, Link } from 'lucide-react';
import './ProjectCard.css';

const ProjectCard = ({ project }) => {
  return (
    <article className="project-card">
      <div className="project-image">
        <img src={project.image} alt={project.title} loading="lazy" />
      </div>
      <div className="project-content">
        <h3 className="project-title">{project.title}</h3>
        <p className="project-description">{project.description}</p>
        <div className="project-tech">
          {project.technologies.map((tech) => (
            <span key={tech} className="tech-badge">
              {tech}
            </span>
          ))}
        </div>
        <div className="project-links">
          <a href={project.liveDemo} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
            Live Demo <ExternalLink size={16} />
          </a>
          <a href={project.github} target="_blank" rel="noopener noreferrer" className="btn btn-outline">
            GitHub <Link size={16} />
          </a>
        </div>
      </div>
    </article>
  );
};

export default ProjectCard;