import React from 'react';
import { motion } from 'framer-motion';

interface SectionNavRailProps {
  activeSection: string;
  onNavigate: (id: string) => void;
}

const waypoints = [
  { id: 'home', label: 'Portal' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'services', label: 'Experience' },
  { id: 'portfolio', label: 'Projects' },
  { id: 'certifications', label: 'Certification' },
  { id: 'arcade', label: 'Mini-Game' },
  { id: 'contact', label: 'Contact' },
];

const SectionNavRail: React.FC<SectionNavRailProps> = ({ activeSection, onNavigate }) => {
  return (
    <nav
      aria-label="Section waypoints"
      className="hidden xl:flex fixed right-6 top-1/2 -translate-y-1/2 z-40 flex-col items-end gap-3"
    >
      {waypoints.map((wp) => {
        const isActive = activeSection === wp.id;
        return (
          <button
            key={wp.id}
            onClick={() => onNavigate(wp.id)}
            aria-label={`Jump to ${wp.label}`}
            className="group flex items-center gap-3 py-1 pl-3 pr-1 focus-visible:outline-none"
          >
            <span
              className={`font-mono text-[11px] tracking-wider uppercase transition-all duration-200 ${
                isActive
                  ? 'text-sky-300 opacity-100 translate-x-0'
                  : 'text-slate-400 opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 group-focus-visible:opacity-100 group-focus-visible:translate-x-0'
              }`}
            >
              {wp.label}
            </span>
            <span className="relative flex items-center justify-center w-4 h-4">
              {isActive && (
                <motion.span
                  layoutId="waypoint-ring"
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  className="absolute inset-0 rounded-sm border border-sky-300 shadow-[0_0_10px_rgba(56,189,248,0.6)]"
                />
              )}
              <span
                className={`block rounded-full transition-all duration-200 ${
                  isActive
                    ? 'w-1.5 h-1.5 bg-sky-300'
                    : 'w-1.5 h-1.5 bg-purple-300/40 group-hover:bg-purple-200 group-hover:scale-125'
                }`}
              />
            </span>
          </button>
        );
      })}
    </nav>
  );
};

export default SectionNavRail;
