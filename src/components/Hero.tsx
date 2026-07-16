import React from 'react';
import { ChevronDown, Github, Linkedin, Mail, Phone } from 'lucide-react';
import { useState, useEffect } from 'react';

const Hero: React.FC = () => {
  const [currentTitleIndex, setCurrentTitleIndex] = useState(0);
  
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
      {/* Animated Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-gray-900 to-purple-900/20">
        <div 
          className="absolute inset-0 opacity-20"
          style={{ backgroundImage: `url(${import.meta.env.BASE_URL}bg-pattern.svg)` }}
        ></div>
      </div>

      {/* Floating Particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-cyan-400 rounded-full animate-ping"></div>
        <div className="absolute top-1/3 right-1/3 w-1 h-1 bg-purple-500 rounded-full animate-pulse"></div>
        <div className="absolute bottom-1/4 left-1/3 w-1.5 h-1.5 bg-cyan-400 rounded-full animate-ping delay-1000"></div>
        <div className="absolute bottom-1/3 right-1/4 w-1 h-1 bg-purple-500 rounded-full animate-pulse delay-500"></div>
      </div>

      <div className="container mx-auto px-4 text-center relative z-10">
        <div className="max-w-4xl mx-auto">
          {/* Profile Image Placeholder */}
          <div className="w-48 h-48 mx-auto mb-8 rounded-full bg-gradient-to-br from-cyan-400 to-purple-500 p-1">
            <div className="w-full h-full bg-gray-800 rounded-full flex items-center justify-center overflow-hidden">
              {/* Replace this src with your actual profile picture URL */}
              <img 
                src="https://avatars.githubusercontent.com/u/183574076?s=400&u=a3550a7b6137d2b1a7d963bc302c3c9ecce4e5c2&v=4" 
                alt="Jayavarshini K.S." 
                className="w-full h-full object-cover rounded-full"
              />
              {/* Fallback letter if image fails to load */}
              <span className="text-6xl font-bold text-transparent bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text hidden">
                J
              </span>
            </div>
          </div>

          {/* Name and Title */}
          <h1 className="text-5xl md:text-7xl font-bold mb-4 bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 bg-clip-text text-transparent animate-pulse">
            Jayavarshini K.S.
          </h1>
          
          <h2 className="text-xl md:text-2xl text-gray-300 mb-6 font-light h-16 flex items-center justify-center">
            <span 
              key={currentTitleIndex}
              className="animate-fadeInUp"
            >
              {titles[currentTitleIndex]}
            </span>
          </h2>
          
          <p className="text-lg md:text-xl text-gray-400 mb-8 max-w-3xl mx-auto leading-relaxed">
            Exploring the future through quantum algorithms, cybersecurity, and immersive technologies.
          </p>

          {/* Contact Links */}
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            <a
              href="mailto:jayavarshiniks1@gmail.com"
              className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-cyan-500 to-purple-500 hover:from-cyan-600 hover:to-purple-600 rounded-full transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-cyan-500/25"
            >
              <Mail size={20} />
              <span className="hidden sm:inline">Email</span>
            </a>
            <a
              href="tel:+917904961711"
              className="flex items-center gap-2 px-6 py-3 bg-gray-800 hover:bg-gray-700 border border-gray-600 hover:border-cyan-400 rounded-full transition-all duration-300 transform hover:scale-105"
            >
              <Phone size={20} />
              <span className="hidden sm:inline">Call</span>
            </a>
            <a
              href="https://www.linkedin.com/in/jayavarshini-k-s/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-6 py-3 bg-gray-800 hover:bg-gray-700 border border-gray-600 hover:border-cyan-400 rounded-full transition-all duration-300 transform hover:scale-105"
            >
              <Linkedin size={20} />
              <span className="hidden sm:inline">LinkedIn</span>
            </a>
            <a
              href="https://github.com/Jayavarshini-k-s"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-6 py-3 bg-gray-800 hover:bg-gray-700 border border-gray-600 hover:border-cyan-400 rounded-full transition-all duration-300 transform hover:scale-105"
            >
              <Github size={20} />
              <span className="hidden sm:inline">GitHub</span>
            </a>
          </div>

          {/* Scroll Indicator */}
          <div className="animate-bounce">
            <button
              onClick={scrollToAbout}
              className="p-2 rounded-full border border-gray-600 hover:border-cyan-400 transition-colors duration-300"
            >
              <ChevronDown size={24} className="text-gray-400 hover:text-cyan-400 transition-colors" />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
};

export default Hero;