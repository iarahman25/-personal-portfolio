import React from 'react';
import { skillsData } from '../../data/skillsData';
import SkillCard from '../../components/ui/SkillCard';
import './Skills.css';

const Skills = () => {
  return (
    <section id="skills" className="skills">
      <div className="skills-container">
        <div className="section-header">
          <h2 className="section-title">Skills</h2>
          <p className="section-subtitle">
            Technologies and tools I work with.
          </p>
        </div>
        <div className="skills-grid">
          {skillsData.map((skill) => (
            <SkillCard key={skill.name} skill={skill} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;