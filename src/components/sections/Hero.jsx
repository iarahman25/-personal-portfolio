import React from 'react';
import { Download, ArrowRight } from 'lucide-react';
import './Hero.css';

const Hero = () => {
  return (
    <section id="home" className="hero">
      <div className="hero-container">
        <div className="hero-content">
          <div className="hero-badge">Full Stack Developer</div>
          <h1 className="hero-title">Hi, I'm Abdur Rahman</h1>
          <p className="hero-description">
            I build responsive, user-friendly web applications with React and modern
            frontend technologies. Passionate about clean code and great user experiences.
          </p>
          <div className="hero-actions">
            <a href="/Abdur_Rahman_Resume_Download.pdf" className="btn btn-primary" download>
              <Download size={18} /> Download CV
            </a>
            <a href="#projects" className="btn btn-outline" onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}>
              View Projects <ArrowRight size={18} />
            </a>
          </div>
        </div>
        <div className="hero-image">
          <img src="/LinkedinPhoto.png" alt="Profile" className="profile-img" />
        </div>
      </div>
    </section>
  );
};

export default Hero;