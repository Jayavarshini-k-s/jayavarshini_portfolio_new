import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ExternalLink, Github, X, Eye, Code2 } from 'lucide-react';
import FocusFrame from './FocusFrame';
import SectionHeading from './SectionHeading';

import quantumCipherImg from '../assets/images/project_quantum_cipher_1797754269730.jpg';
import sentinelAiImg from '../assets/images/project_sentinel_ai_1797754271774.jpg';
import vrAstronomyImg from '../assets/images/project_vr_astronomy_1797754272083.jpg';
import vaptScannerImg from '../assets/images/project_vapt_scanner_1797754273247.jpg';
import santoriniAiImg from '../assets/images/project_santorini_ai_1797754272832.jpg';
import olipopScrollImg from '../assets/images/project_olipop_scroll_1797754272943.jpg';

type CustomVisualKind = 'campus-events' | 'fitness-diet' | 'hospital-system';

interface Project {
  id: number;
  title: string;
  category: string;
  description: string;
  longDescription: string;
  technologies: string[];
  image?: string;
  visual?: CustomVisualKind;
  features: string[];
  challenges: string;
  liveUrl?: string;
  github?: string;
  date: string;
  teamProject?: boolean;
}

const projects: Project[] = [
  {
    id: 1,
    title: 'Olipop-Inspired Parallax Scroll Experience',
    category: 'Web Development',
    description:
      'A fully responsive, single-page promotional website with cinematic scroll-based animations and dynamic content system.',
    longDescription:
      "A fully responsive, single-page promotional website built from the ground up to showcase a modern soda brand. The core of the project is a full-screen hero section with a cinematic animation sequence linked directly to the user's scroll position. Built the front-end with React component architecture, scroll-based animation hooks, Tailwind CSS, and a dynamic flavor-switching theme system.",
    technologies: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Canvas API', 'Firebase Hosting'],
    image: olipopScrollImg,
    features: [
      'Cinematic scroll-based animation sequences',
      'Dynamic content system with real-time theme switching',
      'Fully responsive design with mobile optimization',
      'Component-based React architecture',
      'Canvas API integration for smooth animations',
    ],
    challenges:
      'Implemented scroll-linked animations using React hooks and Canvas API, connecting scroll position smoothly to animation frames and optimizing with static generation.',
    liveUrl: 'https://jayavarshini-k-s.github.io/CoolDrinks_AI_website/',
    github: 'https://github.com/Jayavarshini-k-s/CoolDrinks_AI_website',
    date: '2024',
  },
  {
    id: 2,
    title: "Quantum Caesar Cipher Breaker using Grover's Algorithm",
    category: 'Quantum Computing',
    description:
      "Quantum circuit using Grover's algorithm to recover secret keys in Caesar cipher encryption.",
    longDescription:
      "Developed a quantum circuit using Grover's algorithm to recover the secret key in Caesar cipher encryption. Modeled the key search as an unstructured quantum search problem using an oracle-based approach with modular adder and comparator circuits.",
    technologies: ['Qiskit', 'IBM Q', 'Python', 'Quantum Circuits'],
    image: quantumCipherImg,
    features: [
      'Oracle-based quantum search approach',
      'Modular adder and comparator circuits',
      'Quadratic speedup over classical brute-force methods',
      'IBM Q backend simulation with visualization',
    ],
    challenges:
      'Achieved quadratic speedup reducing time complexity from O(N) to O(√N) with amplitude amplification and measurement histograms on IBM Q.',
    github: 'https://github.com/Jayavarshini-k-s/Ceaser_cipher_quantum',
    date: 'June 2025',
  },
  {
    id: 3,
    title: 'SentinelAI – AI-Powered Code Security Auditor',
    category: 'AI & Security',
    description:
      'Platform scanning source code for security vulnerabilities using LLM reasoning combined with static analysis.',
    longDescription:
      'Built an AI-driven platform scanning source code for vulnerabilities using LLM-based reasoning (CodeLlama/GPT-4) combined with traditional static analysis tools (Bandit, Semgrep). Developed in 2 days during the GenAI for Security hackathon track.',
    technologies: ['Streamlit', 'Python', 'FastAPI', 'GPT-4', 'Hugging Face', 'Bandit', 'Semgrep', 'PyTorch'],
    image: sentinelAiImg,
    features: [
      'LLM-based vulnerability detection with CodeLlama and GPT-4',
      'Lightweight Streamlit frontend for code upload',
      'Risk scoring system with severity prioritization',
      'Plain-English explanations for detected vulnerabilities',
      'AI-corrected secure code download',
    ],
    challenges:
      'Combined LLM reasoning with static analysis tools in 48 hours while prioritizing developer-friendly explanations and accurate threat triage.',
    github: 'https://github.com/Priyadeara2427/SentinelAI',
    date: 'April 2025',
    teamProject: true,
  },
  {
    id: 4,
    title: 'Interactive Astronomical Learning Kit Using Virtual Reality',
    category: 'Virtual Reality',
    description:
      'Immersive VR application simulating a solar system environment for interactive celestial exploration.',
    longDescription:
      'Developed an immersive VR application simulating a solar system environment, enabling interactive exploration of celestial bodies with a scene-switching UI navigable via VR controllers or mouse input.',
    technologies: ['Unity', 'XR Interaction Toolkit', 'C#', 'VR Controllers'],
    image: vrAstronomyImg,
    features: [
      'Scene-switching UI for celestial bodies',
      'VR controller and mouse input support',
      'Educational pop-up panels for each planet',
      'Cross-platform VR and non-VR support',
    ],
    challenges:
      "Integrated Unity's XR Interaction Toolkit and Input System for seamless navigation across both VR headsets and desktop inputs.",
    date: '2025 · In Progress',
  },
  {
    id: 8,
    title: 'Santorini Board Game Using Artificial Intelligence',
    category: 'AI & Security',
    description:
      'Full AI module for Santorini board game using Minimax algorithm with Alpha-Beta pruning.',
    longDescription:
      'Using Godot Engine, developed a complete AI opponent for Santorini using Minimax enhanced with Alpha-Beta pruning. Includes legal moves, tower building actions, and win-condition evaluation.',
    technologies: ['Godot', 'GDScript', 'Artificial Intelligence', 'Minimax', 'Alpha-Beta Pruning'],
    image: santoriniAiImg,
    features: [
      'Minimax algorithm with Alpha-Beta pruning',
      'Complete game mechanics implementation',
      'Domain-specific heuristic evaluation',
      'Win-condition tracking',
    ],
    challenges:
      'Engineered a heuristic balancing tower levels, mobility, block opportunities, and winning threats to prune the game tree efficiently.',
    date: 'June 2025',
  },
  {
    id: 5,
    title: 'Campus Event Management System',
    category: 'Web Development',
    description:
      'Campus event portal for viewing, registering, and tracking events with administrative controls.',
    longDescription:
      'Developed a campus event management system enabling students to browse, register, and track events while giving organizers efficient event management dashboards with duplicate-enrollment prevention.',
    technologies: ['Spring Boot', 'Thymeleaf', 'Java', 'MySQL', 'Maven'],
    visual: 'campus-events',
    features: [
      'User event registration and tracking',
      'Admin event management dashboard',
      'Duplicate-enrollment validation',
      'Efficient relational database queries',
    ],
    challenges:
      'Balanced reliable enrollment deduplication with snappy query performance and a straightforward interface.',
    liveUrl: 'https://gatherverse-1.onrender.com',
    github: 'https://github.com/Jayavarshini-k-s/GatherVerse',
    date: 'Nov 2024',
  },
  {
    id: 6,
    title: 'Fitness Diet App',
    category: 'Mobile Development',
    description:
      'Flutter mobile application providing structured diet recommendations for fitness users.',
    longDescription:
      'Built a Flutter-based mobile app offering structured diet recommendations, food search, and categorized nutrition sections tailored for fitness goals.',
    technologies: ['Flutter', 'Dart', 'Mobile Development', 'UI / UX'],
    visual: 'fitness-diet',
    features: [
      'Structured diet recommendations',
      'Fast food search functionality',
      'Categorized nutrition sections',
      'Fitness-focused meal guidance',
    ],
    challenges:
      'Structured dense nutritional data into a clean, intuitive mobile layout supporting diverse fitness goals.',
    github: 'https://github.com/Jayavarshini-k-s/Fitness_diet_App',
    date: 'April 2025',
  },
  {
    id: 7,
    title: 'Hospital Management System',
    category: 'Desktop Application',
    description:
      'GUI-based hospital management application for efficient patient record operations.',
    longDescription:
      'Developed a desktop GUI application to manage patient records with full CRUD operations, live JDBC database connectivity, and Oracle SQLPlus backend storage.',
    technologies: ['Java', 'Oracle SQL', 'NetBeans', 'Java Swing', 'JDBC'],
    visual: 'hospital-system',
    features: [
      'Patient record management',
      'Core CRUD operations',
      'Live relational database connectivity',
      'Structured desktop interface',
    ],
    challenges:
      'Maintained strict data integrity across concurrent record updates while keeping the GUI straightforward for staff.',
    github: 'https://github.com/Jayavarshini-k-s/Hospital_Management_System',
    date: 'April 2025',
  },
  {
    id: 9,
    title: 'VAPT Automation & Orchestration Framework',
    category: 'AI & Security',
    description:
      'Linux-first, offline Vulnerability Assessment and Penetration Testing framework for security analysts.',
    longDescription:
      'A modular, plugin-based offline VAPT framework consolidating scanning methodologies into one local analyst console. Features a privacy-preserving SQLite database, real-time SSE progress tracking, offline NVD CVE correlation, and automated sqlmap injection orchestration.',
    technologies: ['Python', 'FastAPI', 'SQLite', 'sqlmap'],
    image: vaptScannerImg,
    features: [
      'Offline-first architecture',
      'Reconnaissance and fingerprinting modules',
      'Offline NVD CVE vulnerability correlation',
      'Automated injection engine',
      'Local dashboard with real-time progress tracking',
    ],
    challenges:
      'Designed fully offline vulnerability correlation without external cloud APIs while delivering real-time scan feedback.',
    github: 'https://github.com/Jayavarshini-k-s/vapt-scanner',
    date: 'July 2026',
  },
];

const categories = [
  'All',
  'Quantum Computing',
  'AI & Security',
  'Virtual Reality',
  'Web Development',
  'Mobile Development',
  'Desktop Application',
];

const CustomProjectVisual: React.FC<{ kind: CustomVisualKind }> = ({ kind }) => {
  if (kind === 'campus-events') {
    return (
      <svg
        viewBox="0 0 400 240"
        className="w-full h-full object-cover"
        role="img"
        aria-label="Campus Event Management calendar and pass illustration"
      >
        <defs>
          <linearGradient id="ce-bg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#1b0f3e" />
            <stop offset="100%" stopColor="#091d38" />
          </linearGradient>
          <linearGradient id="ce-accent" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#38bdf8" />
            <stop offset="100%" stopColor="#c084fc" />
          </linearGradient>
        </defs>
        <rect width="400" height="240" fill="url(#ce-bg)" />
        <circle cx="340" cy="40" r="90" fill="#38bdf8" fillOpacity="0.12" />
        <circle cx="50" cy="200" r="80" fill="#c084fc" fillOpacity="0.14" />
        {/* Stylized event calendar card */}
        <rect x="64" y="42" width="196" height="156" rx="14" fill="#130b2c" stroke="#7dd3fc" strokeOpacity="0.35" strokeWidth="1.5" />
        <rect x="64" y="42" width="196" height="34" rx="14" fill="url(#ce-accent)" fillOpacity="0.22" />
        <rect x="82" y="54" width="76" height="10" rx="5" fill="#e0f2fe" fillOpacity="0.85" />
        <circle cx="236" cy="59" r="5" fill="#38bdf8" />
        {/* Grid dates */}
        {[0, 1, 2, 3, 4].map((col) =>
          [0, 1, 2].map((row) => {
            const active = (col === 2 && row === 1) || (col === 4 && row === 0) || (col === 1 && row === 2);
            return (
              <rect
                key={`${col}-${row}`}
                x={82 + col * 33}
                y={94 + row * 30}
                width="24"
                height="20"
                rx="5"
                fill={active ? 'url(#ce-accent)' : '#ffffff'}
                fillOpacity={active ? 0.9 : 0.08}
              />
            );
          })
        )}
        {/* Floating ticket pass */}
        <g transform="translate(226, 86) rotate(6)">
          <rect x="0" y="0" width="122" height="84" rx="12" fill="#1f1147" stroke="#c084fc" strokeOpacity="0.6" strokeWidth="1.5" />
          <rect x="14" y="16" width="66" height="8" rx="4" fill="#f0abfc" />
          <rect x="14" y="32" width="90" height="6" rx="3" fill="#cbd5e1" fillOpacity="0.5" />
          <line x1="14" y1="52" x2="108" y2="52" stroke="#94a3b8" strokeOpacity="0.35" strokeDasharray="4 4" />
          <rect x="14" y="62" width="44" height="8" rx="4" fill="#38bdf8" />
          <circle cx="98" cy="66" r="7" fill="#38bdf8" fillOpacity="0.25" stroke="#38bdf8" strokeWidth="1.5" />
        </g>
      </svg>
    );
  }

  if (kind === 'fitness-diet') {
    return (
      <svg
        viewBox="0 0 400 240"
        className="w-full h-full object-cover"
        role="img"
        aria-label="Fitness Diet App nutrition rings and mobile interface illustration"
      >
        <defs>
          <linearGradient id="fd-bg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#091f2a" />
            <stop offset="100%" stopColor="#1b0e36" />
          </linearGradient>
          <linearGradient id="fd-ring" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#34d399" />
            <stop offset="100%" stopColor="#38bdf8" />
          </linearGradient>
        </defs>
        <rect width="400" height="240" fill="url(#fd-bg)" />
        <circle cx="110" cy="60" r="95" fill="#34d399" fillOpacity="0.1" />
        <circle cx="320" cy="190" r="95" fill="#38bdf8" fillOpacity="0.12" />
        {/* Mobile mockup */}
        <rect x="128" y="22" width="144" height="196" rx="22" fill="#0f0b24" stroke="#5eead4" strokeOpacity="0.45" strokeWidth="2" />
        <rect x="176" y="32" width="48" height="6" rx="3" fill="#334155" />
        {/* Macro ring chart */}
        <circle cx="200" cy="96" r="36" fill="none" stroke="#1e293b" strokeWidth="10" />
        <circle
          cx="200"
          cy="96"
          r="36"
          fill="none"
          stroke="url(#fd-ring)"
          strokeWidth="10"
          strokeLinecap="round"
          strokeDasharray="165 230"
          transform="rotate(-90 200 96)"
        />
        <circle
          cx="200"
          cy="96"
          r="22"
          fill="none"
          stroke="#c084fc"
          strokeWidth="7"
          strokeLinecap="round"
          strokeDasharray="92 140"
          transform="rotate(-30 200 96)"
        />
        {/* Meal rows */}
        {[150, 174, 198].map((y, idx) => (
          <g key={y}>
            <rect x="146" y={y} width="108" height="16" rx="6" fill="#ffffff" fillOpacity="0.06" />
            <circle cx="158" cy={y + 8} r="4" fill={idx === 0 ? '#34d399' : idx === 1 ? '#38bdf8' : '#c084fc'} />
            <rect x="168" y={y + 5} width={52 + idx * 8} height="6" rx="3" fill="#e2e8f0" fillOpacity="0.7" />
          </g>
        ))}
        {/* Side stat pills */}
        <rect x="34" y="88" width="76" height="44" rx="10" fill="#121e33" stroke="#34d399" strokeOpacity="0.4" />
        <rect x="46" y="102" width="40" height="7" rx="3.5" fill="#34d399" />
        <rect x="46" y="115" width="52" height="5" rx="2.5" fill="#94a3b8" fillOpacity="0.6" />
        <rect x="290" y="118" width="76" height="44" rx="10" fill="#171033" stroke="#c084fc" strokeOpacity="0.4" />
        <rect x="302" y="132" width="42" height="7" rx="3.5" fill="#c084fc" />
        <rect x="302" y="145" width="48" height="5" rx="2.5" fill="#94a3b8" fillOpacity="0.6" />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 400 240"
      className="w-full h-full object-cover"
      role="img"
      aria-label="Hospital Management System patient records and pulse dashboard illustration"
    >
      <defs>
        <linearGradient id="hm-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#0a192f" />
          <stop offset="100%" stopColor="#1b0e36" />
        </linearGradient>
      </defs>
      <rect width="400" height="240" fill="url(#hm-bg)" />
      <circle cx="320" cy="60" r="85" fill="#38bdf8" fillOpacity="0.14" />
      <circle cx="80" cy="180" r="80" fill="#f472b6" fillOpacity="0.1" />
      {/* Desktop window */}
      <rect x="48" y="34" width="304" height="172" rx="14" fill="#100c26" stroke="#38bdf8" strokeOpacity="0.38" strokeWidth="1.5" />
      <rect x="48" y="34" width="304" height="28" rx="14" fill="#172544" />
      <circle cx="68" cy="48" r="4" fill="#f472b6" />
      <circle cx="82" cy="48" r="4" fill="#facc15" />
      <circle cx="96" cy="48" r="4" fill="#34d399" />
      {/* Medical cross badge */}
      <rect x="68" y="80" width="52" height="52" rx="12" fill="#38bdf8" fillOpacity="0.16" stroke="#38bdf8" strokeOpacity="0.5" />
      <rect x="90" y="92" width="8" height="28" rx="2" fill="#7dd3fc" />
      <rect x="80" y="102" width="28" height="8" rx="2" fill="#7dd3fc" />
      {/* ECG waveform */}
      <polyline
        points="138,108 164,108 176,84 190,126 204,92 216,108 248,108 260,96 272,118 286,108 330,108"
        fill="none"
        stroke="#38bdf8"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Database record rows */}
      {[148, 170, 190].map((y, idx) => (
        <g key={y}>
          <rect x="68" y={y} width="264" height="14" rx="5" fill="#ffffff" fillOpacity="0.06" />
          <rect x="78" y={y + 4} width="64" height="6" rx="3" fill="#c084fc" fillOpacity={0.75 - idx * 0.15} />
          <rect x="160" y={y + 4} width="98" height="6" rx="3" fill="#e2e8f0" fillOpacity="0.45" />
          <rect x="282" y={y + 4} width="38" height="6" rx="3" fill="#38bdf8" fillOpacity="0.7" />
        </g>
      ))}
    </svg>
  );
};

const ProjectMedia: React.FC<{ project: Project; className?: string }> = ({
  project,
  className = '',
}) => {
  const [failed, setFailed] = useState(false);

  if (project.visual) {
    return (
      <div className={className}>
        <CustomProjectVisual kind={project.visual} />
      </div>
    );
  }

  if (!project.image || failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#1d1042] via-[#130b2c] to-[#0a1d36] text-sky-300/80 p-4 text-center ${className}`}
      >
        <Code2 size={28} />
        <span className="font-display text-xs tracking-wide text-slate-300 line-clamp-2">
          {project.title}
        </span>
      </div>
    );
  }

  return (
    <img
      src={project.image}
      alt={project.title}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
};

const Portfolio: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [activeCategory, setActiveCategory] = useState('All');

  useEffect(() => {
    if (!selectedProject) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selectedProject]);

  const filteredProjects =
    activeCategory === 'All'
      ? projects
      : projects.filter((project) => project.category === activeCategory);

  return (
    <section id="portfolio" className="relative py-24 md:py-32">
      <div className="max-w-6xl mx-auto px-5 md:px-8">
        <SectionHeading
          kicker="Selected Work"
          lead="My"
          outline="Projects"
          caption="Research implementations, security tooling, VR explorations, and full-stack builds."
        />

        {/* Interactive segmented filter bar with spring active pill */}
        <div
          role="tablist"
          aria-label="Filter projects by category"
          className="flex flex-wrap justify-center gap-2 mb-12"
        >
          {categories.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => setActiveCategory(category)}
                className={`relative px-4 py-2 text-xs md:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                  isActive ? 'text-slate-950' : 'text-slate-300 hover:text-white'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="project-filter-bg"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-md bg-sky-300 shadow-[0_0_20px_rgba(56,189,248,0.4)]"
                  />
                )}
                <span className="relative z-10">{category}</span>
              </button>
            );
          })}
        </div>

        {/* Animated project grid */}
        <motion.div
          layout
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, idx) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.94, y: 18 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.92, y: 12 }}
                transition={{
                  duration: 0.35,
                  delay: idx * 0.03,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="flex"
              >
                <FocusFrame accent={idx % 3 === 0 ? 'cyan' : idx % 3 === 1 ? 'violet' : 'rose'} tilt className="w-full">
                  <div className="relative overflow-hidden h-48 bg-[#120926]">
                    <ProjectMedia
                      project={project}
                      className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0b0618] via-[#0b0618]/20 to-transparent" />
                  </div>

                  <div className="p-6 flex flex-col flex-1">
                    <p className="font-mono text-[11px] text-sky-300/90 tracking-wide mb-2 tabular-nums">
                      {project.category} · {project.date}
                    </p>

                    <h3 className="font-display text-lg font-bold text-white leading-snug mb-2.5 group-hover:text-sky-200 transition-colors">
                      {project.title}
                    </h3>

                    <p className="text-sm text-slate-300/90 mb-4 line-clamp-3 leading-relaxed">
                      {project.description}
                    </p>

                    <p className="text-xs text-purple-200/80 mb-5 mt-auto">
                      {project.technologies.slice(0, 4).join(' · ')}
                    </p>

                    <div className="flex items-center gap-2 pt-4 border-t border-purple-300/15">
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="flex-1 px-4 py-2 font-display text-xs font-semibold tracking-wide text-sky-200 hover:text-slate-950 bg-sky-400/10 hover:bg-sky-300 border border-sky-300/30 hover:border-sky-300 rounded-md transition-all duration-200 whitespace-nowrap"
                      >
                        View Details
                      </button>
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Open live site for ${project.title}`}
                          className="p-2 rounded-md bg-white/5 hover:bg-sky-400/20 border border-purple-300/20 hover:border-sky-300/50 text-slate-200 hover:text-sky-300 transition-colors"
                        >
                          <Eye size={16} />
                        </a>
                      )}
                      {project.github && (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Open source code for ${project.title}`}
                          className="p-2 rounded-md bg-white/5 hover:bg-purple-400/20 border border-purple-300/20 hover:border-purple-300/50 text-slate-200 hover:text-purple-200 transition-colors"
                        >
                          <Github size={16} />
                        </a>
                      )}
                    </div>
                  </div>
                </FocusFrame>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Smooth animated Project Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            key="project-modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-[100] bg-[#06030f]/85 backdrop-blur-md flex items-center justify-center p-4"
          >
            <motion.div
              key="project-modal-panel"
              initial={{ opacity: 0, scale: 0.94, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              transition={{ duration: 0.26, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-labelledby="project-modal-title"
              className="relative max-w-3xl w-full max-h-[88vh] overflow-y-auto rounded-2xl bg-[#110828] border border-sky-300/35 shadow-[0_30px_90px_rgba(0,0,0,0.8)]"
            >
              <div className="relative h-56 md:h-64 bg-[#0b0618]">
                <ProjectMedia
                  project={selectedProject}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#110828] via-[#110828]/35 to-transparent" />
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close project details"
                  className="absolute top-4 right-4 p-2.5 rounded-lg bg-[#0b0618]/85 hover:bg-sky-300 text-slate-200 hover:text-slate-950 border border-purple-300/30 transition-colors"
                >
                  <X size={18} />
                </button>
              </div>

              <div className="p-6 md:p-8">
                <p className="font-mono text-xs text-sky-300 mb-2 tabular-nums">
                  {selectedProject.category} · {selectedProject.date}
                  {selectedProject.teamProject ? ' · Team Project' : ''}
                </p>

                <h3
                  id="project-modal-title"
                  className="font-display text-2xl md:text-3xl font-bold text-white mb-4"
                >
                  {selectedProject.title}
                </h3>

                <p className="text-slate-300 leading-relaxed mb-6">
                  {selectedProject.longDescription}
                </p>

                <div className="grid md:grid-cols-2 gap-6 mb-6 border-t border-purple-300/15 pt-6">
                  <div>
                    <h4 className="font-display text-base font-semibold text-sky-300 mb-3">
                      Key Features
                    </h4>
                    <ul className="space-y-2">
                      {selectedProject.features.map((feature, index) => (
                        <li key={index} className="flex items-start gap-2.5 text-sm text-slate-300">
                          <span aria-hidden="true" className="mt-2 w-1.5 h-1.5 shrink-0 bg-sky-300 rotate-45" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="font-display text-base font-semibold text-purple-300 mb-3">
                      Technologies
                    </h4>
                    <p className="text-sm text-slate-300 leading-relaxed mb-5">
                      {selectedProject.technologies.join(' · ')}
                    </p>
                    <h4 className="font-display text-base font-semibold text-purple-300 mb-2">
                      Highlights
                    </h4>
                    <p className="text-sm text-slate-300 leading-relaxed">
                      {selectedProject.challenges}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-3 border-t border-purple-300/15 pt-6">
                  {selectedProject.liveUrl && (
                    <a
                      href={selectedProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 font-display text-sm font-semibold text-slate-950 bg-sky-300 hover:bg-white rounded-md transition-colors whitespace-nowrap"
                    >
                      <Eye size={16} />
                      <span>View Live Site</span>
                      <ExternalLink size={14} />
                    </a>
                  )}
                  {selectedProject.github && (
                    <a
                      href={selectedProject.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 font-display text-sm font-semibold text-slate-100 bg-white/5 hover:bg-white/10 border border-purple-300/30 hover:border-sky-300/60 rounded-md transition-colors whitespace-nowrap"
                    >
                      <Github size={16} />
                      <span>View Source</span>
                      <ExternalLink size={14} />
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Portfolio;