import React from 'react';
import './Experience.css';

const Experience = ({ isDarkMode }) => {
  const experiences = [
    {
      company: 'LAWSIKHO',
      position: 'Software Engineer II - Frontend',
      duration: 'August 2025 - Present',
      achievements: [
        'Architected and developed scalable frontend modules using React.js, Next.js, and TypeScript',
        'Built high-performance UI systems with reusable component libraries',
        'Integrated REST APIs and optimized frontend-backend communication',
        'Implemented advanced state management using Redux Toolkit and Context API',
        'Enhanced application performance using code splitting and lazy loading',
      ],
      skills: ['React.js', 'TypeScript', 'Material UI', 'GitLab', 'CI/CD', 'Vue.js'],
    },
    {
      company: 'FARENEXUS SOLUTION PVT. LTD.',
      position: 'Web Developer/Web Designer',
      duration: 'August 2023 - August 2025',
      achievements: [
        'Developed and implemented user interfaces based on functional requirements',
        'Created interactive charts and data visualizations using Apex Charts and Recharts',
        'Optimized front-end performance using best practices and modern techniques',
        'Managed data efficiently using state management solutions',
        'Designed and implemented seamless UI/UX for smooth user interactions',
      ],
      skills: ['React.js', 'Material UI', 'Data Visualization', 'TypeScript', 'Redux'],
    },
    {
      company: 'TECHNIANS SOFTECH PVT. LTD.',
      position: 'Frontend Developer',
      duration: 'May 2022 - August 2023',
      achievements: [
        'Implemented UI enhancements and fixes for production releases',
        'Developed 10+ feature modules using React, Redux, TypeScript, and REST/GraphQL APIs',
        'Optimized API request handling to improve data fetching and state management',
        'Built reusable, scalable, and highly responsive frontend applications',
        'Collaborated in Agile sprints to ensure timely feature delivery',
      ],
      skills: ['JavaScript', 'React.js', 'Next.js', 'Tailwind CSS', 'TypeScript', 'Git'],
    },
  ];

  return (
    <section id="experience" className={`experience ${isDarkMode ? 'dark' : 'light'}`}>
      <div className="experience-container">
        <div className="section-header">
          <h2>Experience</h2>
          <div className="underline"></div>
        </div>

        <div className="timeline">
          {experiences.map((exp, index) => (
            <div key={index} className="timeline-item">
              <div className="timeline-marker"></div>
              <div className="timeline-content">
                <div className="exp-header">
                  <h3>{exp.position}</h3>
                  <span className="company">{exp.company}</span>
                </div>
                <p className="duration">{exp.duration}</p>
                <ul className="achievements">
                  {exp.achievements.map((achievement, idx) => (
                    <li key={idx}>{achievement}</li>
                  ))}
                </ul>
                <div className="skills-tags">
                  {exp.skills.map((skill, idx) => (
                    <span key={idx} className="skill-tag">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
