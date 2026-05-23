import React from 'react';
import { FiExternalLink, FiGithub } from 'react-icons/fi';
import './Projects.css';

const Projects = ({ isDarkMode }) => {
  const projects = [
    {
      title: 'E-Commerce Dashboard',
      description: 'A comprehensive dashboard for managing e-commerce operations with real-time analytics, inventory tracking, and order management.',
      technologies: ['React.js', 'Redux', 'Material UI', 'Chart.js', 'Node.js'],
      link: '#',
      github: '#',
      image: '📊',
    },
    {
      title: 'Project Management Tool',
      description: 'A collaborative project management application with kanban boards, real-time updates, and team collaboration features.',
      technologies: ['React.js', 'TypeScript', 'Firebase', 'Tailwind CSS', 'Socket.io'],
      link: '#',
      github: '#',
      image: '📋',
    },
    {
      title: 'Social Media Analytics',
      description: 'A platform for analyzing and visualizing social media metrics with interactive charts and detailed reports.',
      technologies: ['Next.js', 'React', 'Chart.js', 'Axios', 'Tailwind CSS'],
      link: '#',
      github: '#',
      image: '📈',
    },
    {
      title: 'Task Management App',
      description: 'A productivity app featuring task organization, priority levels, reminders, and progress tracking capabilities.',
      technologies: ['React.js', 'Context API', 'LocalStorage', 'CSS Modules', 'Vite'],
      link: '#',
      github: '#',
      image: '✅',
    },
    {
      title: 'Weather Forecast App',
      description: 'A weather application with real-time weather data, forecasts, and location-based features with a beautiful UI.',
      technologies: ['React.js', 'Axios', 'OpenWeather API', 'Tailwind CSS', 'Geolocation API'],
      link: '#',
      github: '#',
      image: '🌤️',
    },
    {
      title: 'Portfolio Website',
      description: 'A modern, responsive portfolio website showcasing projects and skills with dark/light theme support.',
      technologies: ['React.js', 'React Scroll', 'EmailJS', 'CSS3', 'Responsive Design'],
      link: '#',
      github: '#',
      image: '💼',
    },
  ];

  return (
    <section id="projects" className={`projects ${isDarkMode ? 'dark' : 'light'}`}>
      <div className="projects-container">
        <div className="section-header">
          <h2>Featured Projects</h2>
          <div className="underline"></div>
        </div>

        <div className="projects-grid">
          {projects.map((project, index) => (
            <div key={index} className="project-card">
              <div className="project-image">{project.image}</div>
              <div className="project-content">
                <h3>{project.title}</h3>
                <p className="project-description">{project.description}</p>
                <div className="project-tech">
                  {project.technologies.map((tech, idx) => (
                    <span key={idx}>{tech}</span>
                  ))}
                </div>
                <div className="project-links">
                  <a href={project.link} className="project-link">
                    Live <FiExternalLink size={16} />
                  </a>
                  <a href={project.github} className="project-link">
                    Code <FiGithub size={16} />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
