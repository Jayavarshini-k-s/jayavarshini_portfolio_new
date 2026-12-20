import React, { useCallback, useEffect, useRef, useState } from 'react';
import { MotionConfig } from 'framer-motion';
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
import FloatingSpaceScene from './components/FloatingSpaceScene';
import UfoGameSection from './components/UfoGameSection';
import SectionNavRail from './components/SectionNavRail';
import WarpOverlay from './components/WarpOverlay';
import SpaceshipTransition from './components/SpaceshipTransition';
import { playSpaceshipFlybySound } from './utils/spaceshipSound';

function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [isWarping, setIsWarping] = useState(false);
  const [isLaunchingShip, setIsLaunchingShip] = useState(false);
  const launchLockRef = useRef(false);

  const navigateToSection = useCallback((sectionId: string, withWarp = false) => {
    const element = document.getElementById(sectionId);
    if (!element) return;

    if (withWarp) {
      setIsWarping(true);
      window.setTimeout(() => {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 170);
      window.setTimeout(() => {
        setIsWarping(false);
      }, 720);
    } else {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleOpenPortfolio = useCallback(() => {
    if (launchLockRef.current) return;
    const aboutEl = document.getElementById('about');
    if (!aboutEl) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      aboutEl.scrollIntoView({ behavior: 'auto', block: 'start' });
      return;
    }

    launchLockRef.current = true;
    playSpaceshipFlybySound(1.55);
    setIsLaunchingShip(true);

    // Jump straight to #about underneath the full-screen cosmic curtain so the
    // spaceship diagonally reveals the real section as it flies bottom-left -> top-right.
    window.setTimeout(() => {
      aboutEl.scrollIntoView({ behavior: 'auto', block: 'start' });
      setActiveSection('about');
    }, 150);

    window.setTimeout(() => {
      setIsLaunchingShip(false);
      launchLockRef.current = false;
    }, 1520);
  }, []);

  useEffect(() => {
    const sections = ['home', 'about', 'skills', 'services', 'portfolio', 'certifications', 'arcade', 'contact'];

    const handleScroll = () => {
      const scrollPosition = window.scrollY + window.innerHeight * 0.3;

      for (let i = sections.length - 1; i >= 0; i--) {
        const id = sections[i];
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollPosition) {
          setActiveSection(id);
          return;
        }
      }
      setActiveSection('home');
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="bg-transparent text-slate-100 min-h-screen relative z-0">
        <CustomCursor />
        <MeshGradient />
        <FloatingSpaceScene />
        <WarpOverlay active={isWarping} />
        <SpaceshipTransition active={isLaunchingShip} />
        <Header activeSection={activeSection} onNavigate={(id) => navigateToSection(id, false)} />
        <SectionNavRail activeSection={activeSection} onNavigate={(id) => navigateToSection(id, true)} />

        <main>
          <Hero onOpenPortfolio={handleOpenPortfolio} />
          <About />
          <Skills />
          <Services />
          <Portfolio />
          <Certifications />
          <UfoGameSection />
          <Contact />
        </main>

        <Footer onNavigate={(id) => navigateToSection(id, false)} />
      </div>
    </MotionConfig>
  );
}

export default App;