import React from 'react';
import './Projects.css';

function Projects() {
  const projects = [
    {
      id: 1,
      title: 'Access AEquity',
      description: 'Winning Project for InternXL AI Innovation Challenge 2025. An AI-powered platform promoting financial stability for the underprivileged through personalized resources and paperwork assistance.',
      tags: ['HTML', 'CSS', 'JavaScript'],
      link: '#'
    },
    {
      id: 2,
      title: 'Portfolio Website',
      description: 'A sleek personal portfolio showcasing projects and skills with smooth animations and responsive design.',
      tags: ['React', 'CSS', 'Web Design'],
      link: '#'
    },
    {
      id: 3,
      title: 'Team Leto',
      description: 'NASA App Development Challenge Submission: A visual representation of the Apollo II mission through a Meta augumented-reality filter.',
      tags: ['Metaspark', 'Python', 'UI Design'],
      link: '#'
    },
    {
      id: 4,
      title: 'Phista AI',
      description: 'A free-use tool for monitoring social media metrics with real-time data visualization and analytics to protect against phishing scams.',
      tags: ['JavaScript', 'Data Visualization', 'CSS'],
      link: '#'
    },
    {
      id: 5,
      title: 'Choose your Adventure game',
      description: 'An interactive web-based game where players make choices to navigate through a story, leading to multiple possible endings.',
      tags: ['JavaScript', 'API', 'CSS'],
      link: '#'
    },
    {
      id: 6,
      title: 'one moreeee',
      description: 'one moreee\.',
      tags: ['React', 'Node.js', 'Design'],
      link: '#'
    }
  ];

  return (
    <section className="projects section">
      <h2 className="section-title">My Projects</h2>
      
      <div className="projects-grid">
        {projects.map(project => (
          <div key={project.id} className="project-card">
            <div className="project-header">
              <h3>{project.title}</h3>
            </div>
            <p className="project-description">{project.description}</p>
            <div className="project-tags">
              {project.tags.map((tag, index) => (
                <span key={index} className="tag">{tag}</span>
              ))}
            </div>
            <a href={project.link} className="project-link">View Project →</a>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;
