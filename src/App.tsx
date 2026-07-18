import React, { useEffect, useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Certifications from './components/Certifications';
import Services from './components/Services';
import Portfolio from './components/Portfolio';
import Contact from './components/Contact';
import Footer from './components/Footer';
import CustomCursor from './components/CustomCursor';
import MeshGradient from './components/MeshGradient';
import { useScrollReveal } from './hooks/useScrollReveal';

function App() {
  const [activeSection, setActiveSection] = useState('home');
  
  useScrollReveal();

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'about', 'skills', 'services', 'portfolio', 'contact'];
      const scrollPosition = window.scrollY + 100;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="bg-transparent text-foreground min-h-screen relative z-0">
      <CustomCursor />
      <MeshGradient />
      <Header activeSection={activeSection} />
      <Hero />
      <About />
      <Skills />
      <Services />
      <Portfolio />
      <Certifications />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;