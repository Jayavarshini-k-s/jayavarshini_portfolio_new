import React from 'react';
import { Heart, Github, Linkedin, Mail, ArrowUp } from 'lucide-react';

const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-white/5 backdrop-blur-md border-t border-white/10">
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-2">
            <h3 className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent mb-4">
              Jayavarshini K.S.
            </h3>
            <p className="text-gray-400 mb-6 max-w-md">
              Computer Science Engineering student passionate about quantum computing, cybersecurity, 
              and emerging technologies. Building the future through innovative solutions.
            </p>
            <div className="flex gap-4">
              <a
                href="https://github.com/jayavarshini-ks"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center w-10 h-10 bg-gray-800 hover:bg-gray-700 rounded-lg transition-colors hover:text-cyan-400"
              >
                <Github size={20} />
              </a>
              <a
                href="https://linkedin.com/in/jayavarshini-ks"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center w-10 h-10 bg-gray-800 hover:bg-gray-700 rounded-lg transition-colors hover:text-blue-400"
              >
                <Linkedin size={20} />
              </a>
              <a
                href="mailto:jayavarshiniks1@gmail.com"
                className="flex items-center justify-center w-10 h-10 bg-gray-800 hover:bg-gray-700 rounded-lg transition-colors hover:text-cyan-400"
              >
                <Mail size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {[
                { name: 'About', href: '#about' },
                { name: 'Skills', href: '#skills' },
                { name: 'Services', href: '#services' },
                { name: 'Portfolio', href: '#portfolio' },
                { name: 'Contact', href: '#contact' },
              ].map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-gray-400 hover:text-cyan-400 transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Specializations */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-4">Specializations</h4>
            <ul className="space-y-2">
              {[
                'Quantum Computing',
                'Cybersecurity',
                'Virtual Reality',
                'Blockchain',
                'Ethical Hacking',
                'Cryptoanalysis',
              ].map((spec) => (
                <li key={spec}>
                  <span className="text-gray-400">{spec}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8 flex flex-col md:flex-row items-center justify-between">
          <div className="flex items-center gap-2 text-gray-400 mb-4 md:mb-0">
            <span>Made with</span>
            <Heart size={16} className="text-red-500" />
            <span>and cutting-edge technology</span>
          </div>
          
          <div className="flex items-center gap-4">
            <p className="text-gray-400 text-sm">
              © 2024 Jayavarshini K.S. All rights reserved.
            </p>
            <button
              onClick={scrollToTop}
              className="flex items-center justify-center w-10 h-10 bg-gray-800 hover:bg-gray-700 rounded-lg transition-colors hover:text-cyan-400"
            >
              <ArrowUp size={20} />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;