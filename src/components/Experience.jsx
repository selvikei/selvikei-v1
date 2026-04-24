import React from 'react';

const Experience = () => {
  return (
    <section id="experience">
      <div className="section-wrap">
        <div className="section-header">
          <span className="section-num">03</span>
          <h2 className="section-title">Experience</h2>
          <div className="section-line"></div>
        </div>

        {/* Inline style diubah ke format React Object */}
        <div style={{ fontSize: '10px', letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--navy-light)', marginBottom: '1rem' }}>
          Education
        </div>
        
        <div className="edu-card">
          <div>
            <div className="edu-school">EEPIS — Politeknik Elektronika Negeri Surabaya</div>
            <div className="edu-degree">Associate Degree (D3) · Informatics Engineering</div>
            <div className="edu-period">Aug 2023 – Present</div>
            <div className="edu-courses">
              <span className="tag" style={{ fontSize: '11px' }}>Web Development</span>
              <span className="tag" style={{ fontSize: '11px' }}>Mobile App Dev</span>
              <span className="tag" style={{ fontSize: '11px' }}>Database Systems</span>
              <span className="tag" style={{ fontSize: '11px' }}>QA & Testing</span>
              <span className="tag" style={{ fontSize: '11px' }}>Agile</span>
            </div>
          </div>
          <div className="gpa-box">
            <div className="gpa-num">3.81</div>
            <div className="gpa-label">GPA / 4.00</div>
          </div>
        </div>

        <div style={{ fontSize: '10px', letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--navy-light)', marginBottom: '1rem', marginTop: '2rem' }}>
          Work
        </div>
        
        <div className="exp-item">
          <div className="exp-meta">
            <div className="exp-company">PT Wahana Meditek</div>
            <div className="exp-period">Jul 2025 – Dec 2025</div>
          </div>
          <div>
            <div className="exp-role">Software Quality Assurance</div>
            <div className="exp-type">Internship</div>
            <ul className="exp-bullets">
              <li>Completed regression testing for 10 features in 5 working days, ensuring system stability after updates.</li>
              <li>Tested 5 application modules with over 90% pass rate, improving overall application reliability.</li>
              <li>Designed and executed manual, integration, and API test cases using Postman.</li>
              <li>Collaborated in an Agile team to identify and resolve issues efficiently, supporting timely delivery.</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;