import React from 'react';
import { ChevronDown, Github, Linkedin, Mail, Phone } from 'lucide-react';
import { useState, useEffect } from 'react';
import { useParallax } from '../hooks/useParallax';

const Hero: React.FC = () => {
  const [currentTitleIndex, setCurrentTitleIndex] = useState(0);
  const parallaxOffset = useParallax(0.4);
  const slowParallax = useParallax(0.15);
  
  const titles = [
    'Aspiring Quantum Computing and Cybersecurity Enthusiast',
    'VR Developer & Immersive Technology Creator',
    'Full-Stack Web Application Developer',
    'Mobile App Developer & UI/UX Designer',
    'Database Systems & Backend Developer',
    'Blockchain Technology Explorer',
    'Ethical Hacker & Security Researcher',
    'Machine Learning & AI Enthusiast'
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTitleIndex((prevIndex) => (prevIndex + 1) % titles.length);
    }, 3000); // Change title every 3 seconds

    return () => clearInterval(interval);
  }, [titles.length]);

  const scrollToAbout = () => {
    const element = document.getElementById('about');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Animated Background - Made transparent to let global MeshGradient show */}
      <div 
        className="absolute inset-0 opacity-30 pointer-events-none"
        style={{ transform: `translateY(${slowParallax}px)` }}
      >
        <div 
          className="absolute inset-0"
          style={{ backgroundImage: `url(${import.meta.env.BASE_URL}bg-pattern.svg)` }}
        ></div>
      </div>

      {/* Floating Particles with parallax */}
      <div 
        className="absolute inset-0 overflow-hidden pointer-events-none"
        style={{ transform: `translateY(${parallaxOffset}px)` }}
      >
        <div className="absolute top-1/4 left-1/4 w-3 h-3 bg-cyan-400 rounded-full animate-ping glow-cyan"></div>
        <div className="absolute top-1/3 right-1/3 w-2 h-2 bg-purple-500 rounded-full animate-pulse glow-purple"></div>
        <div className="absolute bottom-1/4 left-1/3 w-2.5 h-2.5 bg-cyan-400 rounded-full animate-ping delay-1000"></div>
        <div className="absolute bottom-1/3 right-1/4 w-2 h-2 bg-purple-500 rounded-full animate-pulse delay-500 glow-purple"></div>
      </div>

      <div className="container mx-auto px-4 text-center relative z-10">
        <div className="max-w-5xl mx-auto">
          {/* Profile Image Placeholder */}
          <div className="reveal w-48 h-48 mx-auto mb-8 rounded-full bg-gradient-to-br from-cyan-400 to-purple-500 p-1 shadow-2xl shadow-cyan-500/20">
            <div className="w-full h-full bg-gray-900 rounded-full flex items-center justify-center overflow-hidden border-2 border-background">
              {/* Replace this src with your actual profile picture URL */}
              <img 
                src="https://avatars.githubusercontent.com/u/183574076?s=400&u=a3550a7b6137d2b1a7d963bc302c3c9ecce4e5c2&v=4" 
                alt="Jayavarshini K.S." 
                className="w-full h-full object-cover rounded-full"
              />
            </div>
          </div>

          {/* Name and Title */}
          <h1 className="reveal delay-100 text-6xl md:text-8xl font-black mb-4 tracking-tighter">
            <span className="bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 bg-clip-text text-transparent animate-pulse">
              Jayavarshini
            </span>
            <br />
            <span className="text-outline text-white/90">
              K.S.
            </span>
          </h1>
          
          <h2 className="reveal delay-200 text-xl md:text-2xl text-gray-300 mb-6 font-light h-16 flex items-center justify-center">
            <span 
              key={currentTitleIndex}
              className="animate-fadeInUp"
            >
              {titles[currentTitleIndex]}
            </span>
          </h2>
          
          <p className="reveal delay-300 text-lg md:text-xl text-gray-400 mb-8 max-w-3xl mx-auto leading-relaxed">
            Exploring the future through quantum algorithms, cybersecurity, and immersive technologies.
          </p>

          {/* Contact Links */}
          <div className="reveal flex flex-wrap justify-center gap-4 mb-12">
            <a
              href="mailto:jayavarshiniks1@gmail.com"
              className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-cyan-500 to-purple-500 hover:from-cyan-400 hover:to-purple-400 text-white rounded-full transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-cyan-500/40 font-semibold"
            >
              <Mail size={20} />
              <span className="hidden sm:inline">Email</span>
            </a>
            <a
              href="tel:+917904961711"
              className="flex items-center gap-2 px-6 py-3 bg-white/5 backdrop-blur-md hover:bg-white/10 border border-white/10 hover:border-cyan-400 rounded-full transition-all duration-300 transform hover:scale-105 shadow-xl font-medium"
            >
              <Phone size={20} />
              <span className="hidden sm:inline">Call</span>
            </a>
            <a
              href="https://www.linkedin.com/in/jayavarshini-k-s/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-6 py-3 bg-white/5 backdrop-blur-md hover:bg-white/10 border border-white/10 hover:border-cyan-400 rounded-full transition-all duration-300 transform hover:scale-105 shadow-xl font-medium"
            >
              <Linkedin size={20} />
              <span className="hidden sm:inline">LinkedIn</span>
            </a>
            <a
              href="https://github.com/Jayavarshini-k-s"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-6 py-3 bg-white/5 backdrop-blur-md hover:bg-white/10 border border-white/10 hover:border-cyan-400 rounded-full transition-all duration-300 transform hover:scale-105 shadow-xl font-medium"
            >
              <Github size={20} />
              <span className="hidden sm:inline">GitHub</span>
            </a>
          </div>

          {/* Scroll Indicator */}
          <div className="reveal animate-bounce">
            <button
              onClick={scrollToAbout}
              className="p-3 rounded-full border-2 border-white/10 hover:border-cyan-400 transition-colors duration-300 bg-background/50 backdrop-blur-sm"
            >
              <ChevronDown size={28} className="text-cyan-400 transition-colors" />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
};

export default Hero;