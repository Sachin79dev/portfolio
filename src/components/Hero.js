import React from 'react';
import { FiArrowRight } from 'react-icons/fi';
import { Link } from 'react-scroll';
import './Hero.css';

const Hero = ({ isDarkMode }) => {
  return (
    <section id="hero" className={`hero ${isDarkMode ? 'dark' : 'light'}`}>
      <div className="hero-container">
        <div className="hero-content">
          <h1 className="hero-title">
            Hi, I'm <span className="gradient-text">Sachin Singh</span>
          </h1>
          <p className="hero-subtitle">Frontend Developer | React Specialist</p>
          <p className="hero-description">
            I build beautiful, responsive, and high-performance web applications with modern technologies.
            With 4 years of experience, I craft digital experiences that users love.
          </p>
          <div className="hero-actions">
            <Link to="contact" smooth={true} duration={500}>
              <button className="btn btn-primary">
                Let's Talk <FiArrowRight size={20} />
              </button>
            </Link>
            <a href="#projects">
              <button className="btn btn-secondary">View My Work</button>
            </a>
          </div>
        </div>
        <div className="hero-visual">
          <div className="hero-gradient"></div>
          <div className="hero-card">
            <div className="card-content">
              <p className="card-text">Frontend Developer</p>
              <p className="card-text-small">React • TypeScript • Tailwind</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
