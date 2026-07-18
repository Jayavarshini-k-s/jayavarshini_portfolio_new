import React from 'react';
import { Cpu, Trophy, Building, ShieldCheck } from 'lucide-react';

const Services: React.FC = () => {
  const experiences = [
    {
      icon: <Building size={32} />,
      title: 'Software Developer and Cybersecurity',
      company: 'SONA BLW PRECISION FORGINGS LIMITED',
      date: '05/2026 - 06/2026 | Tamil Nadu, India',
      description: 'Built a full-stack Insurance Policies Management Portal and an offline-first VAPT Automation Framework.',
      features: [
        'Digitized and centralized corporate insurance workflows across departments',
        'Implemented authentication, role-based access control, and automated alerts',
        'Designed a modular, plugin-based security scanning platform for reconnaissance and vulnerability correlation',
        'Used Python, FastAPI, React.js, Node.js, Express.js, MySQL, Docker',
      ],
      gradient: 'from-blue-400 to-indigo-500',
    },
    {
      icon: <Cpu size={32} />,
      title: 'Quantum Computing and Cryptanalysis Research Internship',
      company: 'NIT Trichy',
      date: '05/2025 - 06/2025',
      description: 'Developed Quantum Caesar Cipher Breaker using Grover\'s Algorithm.',
      features: [
        'Achieved quadratic speedup over classical brute-force',
        'Reduced time complexity from O(N) to O(√N)',
        'Worked with IBM Qiskit and IBM Quantum Composer',
      ],
      gradient: 'from-cyan-400 to-blue-500',
    },
    {
      icon: <Trophy size={32} />,
      title: 'Hackathon Winner - Semiconductor Data Track',
      company: 'KLA Unhack\'25 - Die Analyzer Automation Challenge',
      date: '07/2025',
      description: 'Built a Python-based solution to analyze wafer inspection data by aligning and overlaying rotated ink files on die matrices.',
      features: [
        'Identified valid, good, and bad dies',
        'Implemented matrix rotation (90° correction) and dynamic output formatting',
        'Die classification logic across multiple test cases using custom validators',
        'CLI-based processing using Python and NumPy',
      ],
      gradient: 'from-yellow-400 to-red-500',
    },
  ];

  return (
    <section id="services" className="py-20 bg-transparent">
      <div className="container mx-auto px-4">
        <div className="reveal text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-black mb-4 tracking-tight">
            My <span className="text-outline">Experience</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Professional work experience, research internships, and hackathon achievements
          </p>
        </div>

        <div className="max-w-6xl mx-auto grid lg:grid-cols-3 md:grid-cols-2 gap-8">
          {experiences.map((exp, index) => (
            <div
              key={index}
              className="reveal group bg-white/5 backdrop-blur-md rounded-2xl p-8 border border-white/10 hover:border-cyan-400/50 transition-all duration-300 transform hover:scale-105 flex flex-col"
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div className="mb-6 flex-1">
                <div className={`inline-flex p-4 rounded-2xl bg-gradient-to-r ${exp.gradient} text-white mb-4`}>
                  {exp.icon}
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">{exp.title}</h3>
                <h4 className="text-lg font-semibold text-cyan-400 mb-1">{exp.company}</h4>
                <p className="text-sm text-gray-400 mb-4">{exp.date}</p>
                <p className="text-gray-300 leading-relaxed text-sm mb-4">{exp.description}</p>
              </div>

              <div className="space-y-3 mt-auto">
                {exp.features.map((feature, featureIndex) => (
                  <div key={featureIndex} className="flex items-start gap-3">
                    <div className="w-2 h-2 mt-1.5 shrink-0 bg-gradient-to-r from-cyan-400 to-purple-500 rounded-full" />
                    <span className="text-gray-300 text-sm">{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;