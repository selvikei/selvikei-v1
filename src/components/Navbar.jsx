import React from 'react';

const Navbar = () => {
  return (
    <nav>
      <span className="nav-logo">SRN</span>
      <ul className="nav-links">
        <li><a href="#profile">Profile</a></li>
        <li><a href="#skills">Skills</a></li>
        <li><a href="#experience">Experience</a></li>
        <li><a href="#projects">Projects</a></li>
        <li><a href="#contact">Contact</a></li>
      </ul>
    </nav>
  );
};

export default Navbar;