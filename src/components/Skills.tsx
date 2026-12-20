import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Code, Shield, Cpu, Blocks, Database, Globe } from 'lucide-react';
import FocusFrame from './FocusFrame';
import SectionHeading from './SectionHeading';

const skillCategories = [
  {
    title: 'Programming Languages',
    icon: <Code size={22} />,
    accent: 'cyan' as const,
    skills: ['Python', 'Java', 'C', 'Qiskit', 'C#', 'JavaScript'],
  },
  {
    title: 'Cybersecurity',
    icon: <Shield size={22} />,
    accent: 'rose' as const,
    skills: ['Ethical Hacking', 'Cryptanalysis', 'Network Security', 'Penetration Testing'],
  },
  {
    title: 'Quantum Computing',
    icon: <Cpu size={22} />,
    accent: 'violet' as const,
    skills: ['Quantum Algorithms', 'Qiskit Framework', 'Quantum Circuits', 'IBM Quantum'],
  },
  {
    title: 'Web Development',
    icon: <Globe size={22} />,
    accent: 'cyan' as const,
    skills: ['React.js', 'HTML / CSS', 'Spring Boot', 'Node.js'],
  },
  {
    title: 'Mobile & VR Development',
    icon: <Blocks size={22} />,
    accent: 'violet' as const,
    skills: ['Flutter', 'VR / AR Development', 'Unity', 'Dart'],
  },
  {
    title: 'Data Science & AI',
    icon: <Database size={22} />,
    accent: 'rose' as const,
    skills: ['Pandas', 'Scikit-learn', 'NumPy', 'Matplotlib'],
  },
];

const additionalTech = [
  'Web3',
  'Truffle',
  'Express.js',
  'Kali Linux',
  'Linux',
  'MongoDB',
  'SQLPlus',
  'Wireshark',
  'Blockchain',
  'Docker',
  'Git / GitHub',
  'Godot / GDScript',
  'Ganache',
  'Oracle DB / JDBC',
  'Java Swing / C++',
  'Adobe Photoshop',
];

const Skills: React.FC = () => {
  const [focusedTech, setFocusedTech] = useState<string | null>(null);

  return (
    <section id="skills" className="relative py-24 md:py-32">
      <div className="max-w-6xl mx-auto px-5 md:px-8">
        <SectionHeading
          kicker="Capabilities"
          lead="Technical"
          outline="Skills"
          caption="Proficiency across quantum algorithms, defensive and offensive security, full-stack engineering, and immersive VR."
        />

        {/* Main 3-column FocusFrame skill clusters */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-10 items-stretch">
          {skillCategories.map((category, idx) => (
            <FocusFrame
              key={category.title}
              accent={category.accent}
              tilt
              delay={idx * 0.06}
              className="p-7"
            >
              <div className="flex items-center gap-3.5 mb-6">
                <div className="p-2.5 rounded-xl bg-white/5 border border-purple-300/20 text-sky-300 group-hover:scale-110 group-hover:border-sky-300/50 transition-all duration-200">
                  {category.icon}
                </div>
                <h3 className="font-display text-xl font-bold text-white group-hover:text-sky-200 transition-colors">
                  {category.title}
                </h3>
              </div>

              <ul className="space-y-2.5 mt-auto">
                {category.skills.map((skill) => (
                  <li
                    key={skill}
                    className="flex items-center justify-between py-2 border-b border-purple-300/10 last:border-b-0 text-sm text-slate-300 group-hover:text-slate-100 transition-colors"
                  >
                    <span>{skill}</span>
                    <span
                      aria-hidden="true"
                      className="w-1.5 h-1.5 bg-sky-300/40 group-hover:bg-sky-300 transition-colors rotate-45"
                    />
                  </li>
                ))}
              </ul>
            </FocusFrame>
          ))}
        </div>

        {/* Interactive focusable technology index */}
        <FocusFrame accent="violet" className="p-8" delay={0.12}>
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-6">
            <h3 className="font-display text-2xl font-bold text-white">
              Additional <span className="text-earth-outline">Technologies</span>
            </h3>
            <span className="font-mono text-xs text-slate-400">
              {focusedTech ? `Highlighted: ${focusedTech}` : 'Hover or focus a tool to highlight'}
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
            {additionalTech.map((tech) => {
              const isHighlighted = focusedTech === tech;
              return (
                <motion.button
                  key={tech}
                  type="button"
                  whileHover={{ y: -2 }}
                  transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                  onMouseEnter={() => setFocusedTech(tech)}
                  onMouseLeave={() => setFocusedTech(null)}
                  onFocus={() => setFocusedTech(tech)}
                  onBlur={() => setFocusedTech(null)}
                  className={`relative text-left px-4 py-3 rounded-lg border text-sm transition-all duration-150 ${
                    isHighlighted
                      ? 'bg-sky-400/15 border-sky-300/60 text-white shadow-[0_0_20px_rgba(56,189,248,0.18)]'
                      : 'bg-white/[0.02] border-purple-300/15 text-slate-300 hover:text-white'
                  }`}
                >
                  {isHighlighted && (
                    <motion.span
                      layoutId="tech-focus-corner"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="pointer-events-none absolute top-1 left-1 w-2 h-2 border-t border-l border-sky-300"
                    />
                  )}
                  <span className="truncate block">{tech}</span>
                </motion.button>
              );
            })}
          </div>
        </FocusFrame>
      </div>
    </section>
  );
};

export default Skills;