import React from 'react';

const Hero = () => {
  return (
    <section id="profile">
      <div className="hero-bg"></div>
      <div className="hero-grid">
        <div>
          <div className="hero-label">Full-Stack Developer</div>
          <h1 className="hero-name">Selvi<br />Riska Nisa</h1>
          <p className="hero-title">Web · Mobile · QA</p>
          <p className="hero-desc">
            Experienced in Laravel, Flutter, and relational databases. Building web and mobile applications with a strong focus on API integration, system flow, and database management.
          </p>
          <div className="hero-actions">
            <a href="#contact" className="btn-primary">Get in touch &rarr;</a>
            <a href="#projects" className="btn-ghost">View Projects</a>
          </div>
        </div>

        <div className="avatar-card">
          <div className="avatar-initials">SRN</div>
          <div className="avatar-name">Selvi Riska Nisa</div>
          <div className="avatar-role">Junior Full-Stack Developer</div>
          <div className="avatar-info">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0 1 18 0z"/>
              <circle cx="12" cy="10" r="3"/>
            </svg>
            Surabaya, Indonesia
          </div>
          <div className="avatar-info">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.15 14a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.06 3h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.09 10.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 21 18z"/>
            </svg>
            +62 857 8415 2004
          </div>
          <div className="cert-badge">
            <div className="dot"></div>
            BNSP Certified · Junior Mobile Dev
          </div>
          <div className="cert-badge">
            <div className="dot"></div>
            GPA 3.81 / 4.00
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;