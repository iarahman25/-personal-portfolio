import React from 'react';
import { Link, Mail, Phone } from 'lucide-react';
import './Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-content">
          <div className="footer-brand">Abdur Rahman</div>
          <div className="footer-social">
            <a href="#" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
              <Link size={24} />
            </a>
            <a href="#" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
              <Mail size={24} />
            </a>
            <a href="#" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
              <Phone size={24} />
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