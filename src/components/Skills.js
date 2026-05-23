import React from 'react';
import './Skills.css';

const Skills = ({ isDarkMode }) => {
  const skillCategories = [
    {
      category: 'Frontend',
      skills: ['React.js', 'Next.js', 'JavaScript (ES6+)', 'TypeScript', 'HTML5', 'CSS3'],
    },
    {
      category: 'Styling',
      skills: ['Tailwind CSS', 'SCSS/SASS', 'Material UI', 'Styled Components', 'CSS Modules', 'Responsive Design'],
    },
    {
      category: 'State Management',
      skills: ['Redux', 'Redux Toolkit', 'Context API', 'Zustand', 'Recoil'],
    },
    {
      category: 'Tools & Version Control',
      skills: ['Git', 'GitHub', 'GitLab', 'npm', 'Webpack', 'Vite'],
    },
    {
      category: 'DevOps & CI/CD',
      skills: ['CI/CD Pipelines', 'GitHub Actions', 'Docker', 'Jenkins'],
    },
    {
      category: 'Performance & Accessibility',
      skills: ['Lighthouse', 'Code Splitting', 'Lazy Loading', 'WCAG Compliance', 'Web Performance', 'SEO'],
    },
    {
      category: 'APIs & Data',
      skills: ['REST APIs', 'GraphQL', 'Axios', 'Fetch API', 'JSON'],
    },
    {
      category: 'Testing',
      skills: ['Jest', 'React Testing Library', 'Vitest', 'Unit Testing'],
    },
  ];

  return (
    <section id="skills" className={`skills ${isDarkMode ? 'dark' : 'light'}`}>
      <div className="skills-container">
        <div className="section-header">
          <h2>Skills & Expertise</h2>
          <div className="underline"></div>
        </div>

        <div className="skills-grid">
          {skillCategories.map((category, index) => (
            <div key={index} className="skill-category">
              <h3>{category.category}</h3>
              <div className="skills-list">
                {category.skills.map((skill, idx) => (
                  <div key={idx} className="skill-item">
                    <span className="skill-dot"></span>
                    {skill}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
