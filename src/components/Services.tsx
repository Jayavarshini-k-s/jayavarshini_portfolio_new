import React from 'react';
import { Building, Cpu, Trophy } from 'lucide-react';
import FocusFrame from './FocusFrame';
import SectionHeading from './SectionHeading';

const experiences = [
  {
    index: '01',
    icon: <Building size={24} />,
    title: 'Software Developer & Cybersecurity Engineer',
    company: 'SONA BLW Precision Forgings Limited',
    date: '05/2026 – 06/2026',
    location: 'Tamil Nadu, India',
    description:
      'Built a full-stack Insurance Policies Management Portal and an offline-first VAPT Automation Framework.',
    features: [
      'Digitized and centralized corporate insurance workflows across departments',
      'Implemented authentication, role-based access control, and automated alerts',
      'Designed a modular, plugin-based security scanning platform for reconnaissance and vulnerability correlation',
      'Stack: Python, FastAPI, React.js, Node.js, Express.js, MySQL, Docker',
    ],
    accent: 'cyan' as const,
  },
  {
    index: '02',
    icon: <Cpu size={24} />,
    title: 'Quantum Computing & Cryptanalysis Research Intern',
    company: 'NIT Trichy',
    date: '05/2025 – 06/2025',
    location: 'Research Internship',
    description:
      "Developed a Quantum Caesar Cipher Breaker using Grover's Algorithm.",
    features: [
      'Achieved quadratic speedup over classical brute-force key search',
      'Reduced time complexity from O(N) to O(√N)',
      'Simulated and verified circuits with IBM Qiskit and IBM Quantum Composer',
    ],
    accent: 'violet' as const,
  },
  {
    index: '03',
    icon: <Trophy size={24} />,
    title: 'Hackathon Winner · Semiconductor Data Track',
    company: "KLA Unhack'25 — Die Analyzer Automation Challenge",
    date: '07/2025',
    location: 'Hackathon',
    description:
      'Built a Python solution analyzing wafer inspection data by aligning and overlaying rotated ink files on die matrices.',
    features: [
      'Automated classification of valid, good, and defective dies',
      'Implemented 90° matrix rotation correction and dynamic output formatting',
      'Validated accuracy across multi-case suites using custom CLI validators',
    ],
    accent: 'rose' as const,
  },
];

const Services: React.FC = () => {
  return (
    <section id="services" className="relative py-24 md:py-32">
      <div className="max-w-6xl mx-auto px-5 md:px-8">
        <SectionHeading
          kicker="Timeline"
          lead="My"
          outline="Experience"
          caption="Industry engineering, quantum cryptanalysis research, and competitive hackathon builds."
        />

        <div className="grid lg:grid-cols-3 md:grid-cols-2 gap-6 items-stretch">
          {experiences.map((exp, idx) => (
            <FocusFrame
              key={exp.index}
              accent={exp.accent}
              tilt
              delay={idx * 0.08}
              className="p-8"
            >
              <div className="flex items-center justify-between mb-6">
                <div className="p-3 rounded-xl bg-white/5 border border-purple-300/20 text-sky-300 group-hover:border-sky-300/50 transition-colors">
                  {exp.icon}
                </div>
                <span className="font-mono text-sm text-purple-300/75 tabular-nums">
                  {exp.index}
                </span>
              </div>

              <h3 className="font-display text-xl font-bold text-white leading-snug mb-2">
                {exp.title}
              </h3>

              <p className="text-sm font-semibold text-sky-300 mb-1">
                {exp.company}
              </p>

              <p className="font-mono text-xs text-slate-400 tabular-nums mb-4">
                {exp.date} · {exp.location}
              </p>

              <p className="text-sm text-slate-300 leading-relaxed mb-6">
                {exp.description}
              </p>

              <ul className="space-y-2.5 mt-auto border-t border-purple-300/15 pt-5">
                {exp.features.map((feature, fIdx) => (
                  <li key={fIdx} className="text-sm text-slate-300/90 leading-relaxed flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-2 w-1.5 h-1.5 shrink-0 bg-purple-300/70 rotate-45"
                    />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </FocusFrame>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;