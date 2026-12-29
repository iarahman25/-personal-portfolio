import React from 'react';
import './SkillCard.css';

const SkillCard = ({ skill }) => {
  return (
    <div className="skill-card">
      <span className="skill-name">{skill.name}</span>
      <div className="progress-bar">
        <div
          className="progress-fill"
          style={{ width: `${skill.level}%` }}
        ></div>
      </div>
    </div>
  );
};

export default SkillCard;