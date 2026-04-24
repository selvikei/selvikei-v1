import React from 'react';

// Komponen Card agar tidak mengulang HTML yang sama
const ProjectCard = ({ num, name, role, desc, period, tags }) => (
  <div className="project-card">
    <div className="project-top-accent"></div>
    <div className="project-num">{num}</div>
    <div className="project-name">{name}</div>
    <span className="project-role-badge">{role}</span>
    <p className="project-desc">{desc}</p>
    <div className="project-period">{period}</div>
    <div style={{ marginTop: '1rem', display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
      {tags.map((tag, index) => (
        <span 
          key={index} 
          className={`tag ${tag.isNavy ? 'navy' : ''}`} 
          style={{ fontSize: '11px' }}
        >
          {tag.name}
        </span>
      ))}
    </div>
  </div>
);

const Projects = () => {
  return (
    <section id="projects">
      <div className="section-wrap">
        <div className="section-header">
          <span className="section-num">04</span>
          <h2 className="section-title">Projects</h2>
          <div className="section-line"></div>
        </div>
        
        <div className="projects-grid">
          <ProjectCard 
            num="01 / Academic"
            name="Prolog Bakery"
            role="Mobile Developer"
            desc="Mobile app with customer & admin roles. Integrated Supabase as backend with GPS-based features, improving order management efficiency for bakery operations."
            period="Jun 2025"
            tags={[{name: 'Flutter'}, {name: 'Supabase', isNavy: true}, {name: 'GPS'}]}
          />
          
          <ProjectCard 
            num="02 / Academic"
            name="SiAkad"
            role="Fullstack Developer"
            desc="Academic Information System with three roles: Admin, Lecturer, and Student. Role-based access control via Laravel Sanctum across web and mobile platforms."
            period="Apr 2025 – Jun 2025"
            tags={[{name: 'Laravel', isNavy: true}, {name: 'Flutter'}, {name: 'MySQL'}]}
          />
          
          <ProjectCard 
            num="03 / Academic"
            name="Autochef"
            role="Mobile & Backend Dev"
            desc="Recipe app with responsive Flutter UI and backend API integration. Managed release and deployment to Google Play Store across Agile sprints."
            period="Feb 2025 – Jun 2025"
            tags={[{name: 'Flutter'}, {name: 'API', isNavy: true}, {name: 'Play Store'}]}
          />
        </div>
      </div>
    </section>
  );
};

export default Projects;