import React from 'react';
import { Github, Linkedin, Mail, ArrowUp } from 'lucide-react';

interface FooterProps {
  onNavigate: (id: string) => void;
}

const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const scrollToTop = () => onNavigate('home');

  return (
    <footer className="relative border-t border-purple-300/15 bg-[#090516]/85 backdrop-blur-md">
      <div className="max-w-6xl mx-auto px-5 md:px-8 py-12">
        <div className="grid md:grid-cols-4 gap-8 pb-10 border-b border-purple-300/12">
          <div className="md:col-span-2">
            <h3 className="font-display text-xl font-bold text-white mb-3">
              Jayavarshini K.S.
            </h3>
            <p className="text-sm text-slate-400 max-w-md leading-relaxed mb-5">
              Computer Science Engineering student exploring quantum computing, cybersecurity, and immersive technology.
            </p>
            <div className="flex items-center gap-3">
              <a
                href="https://github.com/Jayavarshini-k-s"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="p-2.5 rounded-md bg-white/5 hover:bg-sky-300 text-slate-300 hover:text-slate-950 border border-purple-300/20 hover:border-sky-300 transition-colors"
              >
                <Github size={16} />
              </a>
              <a
                href="https://www.linkedin.com/in/jayavarshini-k-s/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="p-2.5 rounded-md bg-white/5 hover:bg-sky-300 text-slate-300 hover:text-slate-950 border border-purple-300/20 hover:border-sky-300 transition-colors"
              >
                <Linkedin size={16} />
              </a>
              <a
                href="mailto:jayavarshiniks1@gmail.com"
                aria-label="Email"
                className="p-2.5 rounded-md bg-white/5 hover:bg-sky-300 text-slate-300 hover:text-slate-950 border border-purple-300/20 hover:border-sky-300 transition-colors"
              >
                <Mail size={16} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-display text-sm font-semibold tracking-wider uppercase text-sky-300 mb-3">
              Sections
            </h4>
            <ul className="space-y-2 text-sm">
              {[
                { label: 'About', id: 'about' },
                { label: 'Skills', id: 'skills' },
                { label: 'Experience', id: 'services' },
                { label: 'Projects', id: 'portfolio' },
                { label: 'Certification', id: 'certifications' },
              ].map((link) => (
                <li key={link.id}>
                  <button
                    type="button"
                    onClick={() => onNavigate(link.id)}
                    className="text-slate-400 hover:text-sky-300 transition-colors"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display text-sm font-semibold tracking-wider uppercase text-purple-300 mb-3">
              Focus Areas
            </h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li>Quantum Computing</li>
              <li>Cybersecurity</li>
              <li>Cryptanalysis</li>
              <li>Virtual Reality</li>
              <li>Blockchain</li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-slate-400 font-mono tabular-nums">
            © 2026 Jayavarshini K.S.
          </p>

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Scroll back to top"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-md text-xs font-display font-semibold text-slate-200 hover:text-slate-950 bg-white/5 hover:bg-sky-300 border border-purple-300/20 hover:border-sky-300 transition-colors"
          >
            <span>Back to top</span>
            <ArrowUp size={14} />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;