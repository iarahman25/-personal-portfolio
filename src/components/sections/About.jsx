import React from 'react';
import './About.css';

const About = () => {
  return (
    <section id="about" className="about">
      <div className="about-container">
        <div className="section-header">
          <h2 className="section-title">About Me</h2>
          <p className="section-subtitle">
            A little more about who I am and what drives me.
          </p>
        </div>
        <div className="about-content">
          <div className="about-text">
            <p className="about-description">
              I'm a Full Stack Developer with expertise in Python, Django, React & AI,
              and JavaScript. I build scalable, user-friendly web applications and enjoy
              solving complex problems with clean, maintainable code.
            </p>
            <h3>Education</h3>
            <p className="about-education">
              Bachelor of Social Science (BSS) — Bangladesh Open University
            </p>
            <h3>Career Goals</h3>
            <p className="about-goals">
              My goal is to build impactful, AI-powered digital products that help people
              solve real-world problems. I'm always learning and eager to collaborate with
              teams that value quality, innovation, and growth.
            </p>
          </div>
          <div className="about-info">
            <div className="info-item">
              <span className="info-label">Name</span>
              <span className="info-value">Abdur Rahman</span>
            </div>
            <div className="info-item">
              <span className="info-label">Location</span>
              <span className="info-value">Bangladesh</span>
            </div>
            <div className="info-item">
              <span className="info-label">Email</span>
              <span className="info-value">iarahman25@gmail.com</span>
            </div>
            <div className="info-item">
              <span className="info-label">Available for</span>
              <span className="info-value">Freelance & Full-time</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;