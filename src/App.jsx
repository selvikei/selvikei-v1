import React from 'react';
import './index.css';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <hr className="divider" />
      
      <Skills />
      <hr className="divider" />
      
      <Experience />
      <hr className="divider" />
      
      <Projects />
      <hr className="divider" />
      
      <Contact />
      
      <Footer />
    </>
  );
}

export default App;