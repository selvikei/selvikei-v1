import React from 'react';

const Contact = () => {
  return (
    <section id="contact">
      <div className="section-wrap">
        <div className="section-header">
          <span className="section-num">05</span>
          <h2 className="section-title">Contact</h2>
          <div className="section-line"></div>
        </div>
        
        <div className="contact-grid">
          <a href="mailto:selviriskanisa.work@gmail.com" className="contact-item">
            <div className="contact-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="#7fb3e0" strokeWidth="1.5">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                <polyline points="22,6 12,13 2,6"/>
              </svg>
            </div>
            <div>
              <div className="contact-label">Email</div>
              <div className="contact-value">selviriskanisa.work@gmail.com</div>
            </div>
          </a>

          <a href="https://wa.me/+6285784152004" className="contact-item" target="_blank" rel="noreferrer">
            <div className="contact-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="#7fb3e0" strokeWidth="1.5">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.15 14a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.06 3h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.09 10.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 21 18z"/>
              </svg>
            </div>
            <div>
              <div className="contact-label">WhatsApp</div>
              <div className="contact-value">+62 857 8415 2004</div>
            </div>
          </a>

          <a href="https://www.linkedin.com/in/selvi-riska-nisa-2942391b6/" className="contact-item" target="_blank" rel="noreferrer">
            <div className="contact-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="#7fb3e0" strokeWidth="1.5">
                <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
                <rect x="2" y="9" width="4" height="12"/>
                <circle cx="4" cy="4" r="2"/>
              </svg>
            </div>
            <div>
              <div className="contact-label">LinkedIn</div>
              <div className="contact-value">selvi-riska-nisa</div>
            </div>
          </a>

          <a href="https://github.com/selvi937rn" className="contact-item" target="_blank" rel="noreferrer">
            <div className="contact-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="#7fb3e0" strokeWidth="1.5">
                <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/>
              </svg>
            </div>
            <div>
              <div className="contact-label">GitHub</div>
              <div className="contact-value">selvi937rn</div>
            </div>
          </a>
        </div>
      </div>
    </section>
  );
};

export default Contact;