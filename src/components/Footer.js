import React from 'react';
import { FiLinkedin, FiGithub, FiTwitter, FiMail } from 'react-icons/fi';
import './Footer.css';

const Footer = ({ isDarkMode }) => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className={`footer ${isDarkMode ? 'dark' : 'light'}`}>
      <div className="footer-container">
        <div className="footer-content">
          <div className="footer-section">
            <h3>Sachin Singh</h3>
            <p>Frontend Developer | React Specialist</p>
          </div>

          <div className="footer-links">
            <a href="#hero">Home</a>
            <a href="#about">About</a>
            <a href="#experience">Experience</a>
            <a href="#skills">Skills</a>
            <a href="#projects">Projects</a>
            <a href="#contact">Contact</a>
          </div>

          <div className="footer-socials">
            <a href="https://www.linkedin.com/in/sachin-singh-6b1433204/" target="_blank" rel="noopener noreferrer" title="LinkedIn">
              <FiLinkedin size={20} />
            </a>
            <a href="https://github.com" target="_blank" rel="noopener noreferrer" title="GitHub">
              <FiGithub size={20} />
            </a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" title="Twitter">
              <FiTwitter size={20} />
            </a>
            <a href="mailto:sachin.prof.dev@gmail.com" title="Email">
              <FiMail size={20} />
            </a>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; {currentYear} Sachin Singh. All rights reserved.</p>
          <p>Designed & Built with ❤️ using React</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
