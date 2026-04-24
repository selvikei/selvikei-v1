import React from 'react';

// Komponen kecil yang bisa digunakan berulang kali
const SkillGroup = ({ label, tags }) => (
  <div className="skill-group">
    <div className="skill-group-label">{label}</div>
    <div className="skill-tags">
      {tags.map((tag, index) => (
        <span key={index} className={`tag ${tag.isNavy ? 'navy' : ''}`}>
          {tag.name}
        </span>
      ))}
    </div>
  </div>
);

const Skills = () => {
  return (
    <section id="skills">
      <div className="section-wrap">
        <div className="section-header">
          <span className="section-num">02</span>
          <h2 className="section-title">Skills</h2>
          <div className="section-line"></div>
        </div>
        <div className="skills-grid">
          <SkillGroup 
            label="Languages" 
            tags={[{name: 'Dart', isNavy: true}, {name: 'PHP', isNavy: true}, {name: 'JavaScript', isNavy: true}, {name: 'Python', isNavy: true}, {name: 'C', isNavy: true}]} 
          />
          <SkillGroup 
            label="Frontend" 
            tags={[{name: 'React'}, {name: 'Tailwind CSS'}, {name: 'Bootstrap'}]} 
          />
          <SkillGroup 
            label="Backend & Mobile" 
            tags={[{name: 'Laravel', isNavy: true}, {name: 'Flutter', isNavy: true}, {name: 'RESTful API'}, {name: 'Supabase'}]} 
          />
          <SkillGroup 
            label="Databases" 
            tags={[{name: 'MySQL'}, {name: 'PostgreSQL'}, {name: 'Supabase'}]} 
          />
          <SkillGroup 
            label="Testing & QA" 
            tags={[{name: 'Manual Testing'}, {name: 'Postman'}, {name: 'Selenium'}, {name: 'Playwright'}]} 
          />
          <SkillGroup 
            label="Tools" 
            tags={[{name: 'Git'}, {name: 'Figma'}, {name: 'VS Code'}, {name: 'Play Console'}]} 
          />
        </div>
      </div>
    </section>
  );
};

export default Skills;