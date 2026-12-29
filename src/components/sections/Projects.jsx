import React, { useState } from 'react';
import { projectsData } from '../../data/projectsData';
import ProjectCard from '../../components/ui/ProjectCard';
import './Projects.css';

const Projects = () => {
  const [filter, setFilter] = useState('All');

  const technologies = [
    'All',
    ...new Set(projectsData.flatMap((p) => p.technologies)),
  ];

  const filteredProjects =
    filter === 'All'
      ? projectsData
      : projectsData.filter((p) => p.technologies.includes(filter));

  return (
    <section id="projects" className="projects">
      <div className="projects-container">
        <div className="section-header">
          <h2 className="section-title">Projects</h2>
          <p className="section-subtitle">
            A selection of my work.
          </p>
        </div>

        <div className="project-filters">
          {technologies.map((tech) => (
            <button
              key={tech}
              className={`filter-btn ${filter === tech ? 'active' : ''}`}
              onClick={() => setFilter(tech)}
            >
              {tech}
            </button>
          ))}
        </div>

        <div className="projects-grid">
          {filteredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;