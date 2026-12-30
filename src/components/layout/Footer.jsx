import React from 'react';
import { Mail, ExternalLink, Globe } from 'lucide-react';
import './Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-content">
          <div className="footer-brand">Abdur Rahman</div>
          <div className="footer-social">
            <a href="mailto:iarahman25@gmail.com" target="_blank" rel="noopener noreferrer" aria-label="Email" data-tooltip="iarahman25@gmail.com">
              <Mail size={24} />
            </a>
            <a href="https://linkedin.com/in/abdurrahmanfullstack" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" data-tooltip="linkedin.com/in/abdurrahmanfullstack">
              <Globe size={24} />
            </a>
            <a href="https://github.com/iarahman25" target="_blank" rel="noopener noreferrer" aria-label="GitHub" data-tooltip="github.com/iarahman25">
              <ExternalLink size={24} />
            </a>
          </div>
        </div>
        <div className="footer-copyright">
          &copy; {currentYear} Abdur Rahman. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;