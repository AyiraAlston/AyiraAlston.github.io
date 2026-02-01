import React from 'react';
import './About.css';

function About() {
  const skills = [
    'React', 'JavaScript', 'CSS/HTML', 'UI/UX Design',
    'Web Development', 'Responsive Design', 'Git', 'Figma'
  ];

  return (
    <section className="about section">
      <h2 className="section-title">About Me</h2>
      
      <div className="about-content">
        <div className="about-text">
          <p>
            I'm a passionate developer with a flair for creating beautiful, user-friendly digital experiences. 
            With a strong foundation in both design and development, I combine creativity with technical expertise 
            to build modern, responsive websites and applications.
          </p>
          <p>
            I believe that great design isn't just about aesthetics—it's about creating intuitive solutions that 
            users love to interact with. Whether working on a personal project or collaborating with a team, I'm 
            committed to delivering excellence in every pixel.
          </p>
        </div>

        <div className="skills-container">
          <h3>My Skills</h3>
          <div className="skills-grid">
            {skills.map((skill, index) => (
              <div key={index} className="skill-tag">
                {skill}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
