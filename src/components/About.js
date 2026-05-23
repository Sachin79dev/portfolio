import React from 'react';
import './About.css';

const About = ({ isDarkMode }) => {
  const highlights = [
    '4+ Years of Frontend Development',
    'Expert in React.js & TypeScript',
    'Specialized in Performance Optimization',
    'Accessibility & SEO Focus',
  ];

  return (
    <section id="about" className={`about ${isDarkMode ? 'dark' : 'light'}`}>
      <div className="about-container">
        <div className="section-header">
          <h2>About Me</h2>
          <div className="underline"></div>
        </div>

        <div className="about-content">
          <div className="about-text">
            <p className="about-intro">
              I'm a passionate Frontend Developer from Agra, UP with 4 years of comprehensive experience
              in building scalable, high-performance web applications. My expertise lies in React.js,
              TypeScript, and modern UI frameworks.
            </p>

            <p className="about-description">
              I specialize in creating beautiful, responsive user interfaces with a strong focus on
              performance optimization, accessibility (WCAG), and SEO best practices. I'm proficient in
              state management solutions like Redux and Context API, and I love building component-driven
              architectures that scale.
            </p>

            <p className="about-description">
              When I'm not coding, I'm constantly learning new technologies and exploring ways to improve
              web performance. I'm an advocate for clean code, best practices, and collaborative development.
            </p>
          </div>

          <div className="about-highlights">
            {highlights.map((highlight, index) => (
              <div key={index} className="highlight-item">
                <div className="highlight-icon">✓</div>
                <span>{highlight}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
