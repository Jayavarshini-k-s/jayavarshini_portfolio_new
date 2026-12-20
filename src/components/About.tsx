import React from 'react';
import { motion } from 'framer-motion';
import { Github, Linkedin, Mail } from 'lucide-react';
import FocusFrame from './FocusFrame';
import SectionHeading from './SectionHeading';

const About: React.FC = () => {
  return (
    <section id="about" className="relative py-24 md:py-32">
      <div className="max-w-6xl mx-auto px-5 md:px-8">
        <SectionHeading
          kicker="Profile"
          lead="About"
          outline="Me"
          caption="Computer Science Engineering student exploring quantum algorithms, cybersecurity, and immersive virtual reality."
        />

        {/* Balanced profile introduction row with portrait + bio */}
        <div className="grid lg:grid-cols-12 gap-8 items-stretch mb-8">
          <FocusFrame accent="cyan" className="lg:col-span-5 p-8" delay={0.05}>
            <div className="h-full flex flex-col items-center justify-center text-center">
              <div className="relative w-36 h-36 mx-auto mb-6 shrink-0">
                <motion.span
                  aria-hidden="true"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
                  className="absolute -inset-2 rounded-full border border-dashed border-sky-300/45"
                />
                <div className="relative w-full h-full rounded-full overflow-hidden border-2 border-purple-300/40 bg-[#150c2e] flex items-center justify-center">
                  <img
                    src="https://avatars.githubusercontent.com/u/183574076?s=400&u=a3550a7b6137d2b1a7d963bc302c3c9ecce4e5c2&v=4"
                    alt="Jayavarshini K.S."
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-center"
                  />
                </div>
              </div>

              <h3 className="font-display text-2xl font-bold text-white mb-1">
                Jayavarshini K.S.
              </h3>
              <p className="text-sm text-sky-300/90 mb-5">
                Chennai, Tamil Nadu · B.E. CSE (2027)
              </p>

              <div className="flex flex-wrap items-center justify-center gap-3">
                <a
                  href="mailto:jayavarshiniks1@gmail.com"
                  aria-label="Email Jayavarshini"
                  className="p-2.5 rounded-lg bg-white/5 hover:bg-sky-400/15 border border-purple-300/20 hover:border-sky-300/60 text-slate-200 hover:text-sky-300 transition-colors"
                >
                  <Mail size={18} />
                </a>
                <a
                  href="https://www.linkedin.com/in/jayavarshini-k-s/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn profile"
                  className="p-2.5 rounded-lg bg-white/5 hover:bg-sky-400/15 border border-purple-300/20 hover:border-sky-300/60 text-slate-200 hover:text-sky-300 transition-colors"
                >
                  <Linkedin size={18} />
                </a>
                <a
                  href="https://github.com/Jayavarshini-k-s"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub profile"
                  className="p-2.5 rounded-lg bg-white/5 hover:bg-sky-400/15 border border-purple-300/20 hover:border-sky-300/60 text-slate-200 hover:text-sky-300 transition-colors"
                >
                  <Github size={18} />
                </a>
              </div>
            </div>
          </FocusFrame>

          <FocusFrame accent="violet" className="lg:col-span-7 p-8 justify-between" delay={0.12}>
            <div>
              <h3 className="font-display text-2xl font-bold text-white mb-4">
                Personal Bio
              </h3>
              <p className="text-slate-300 leading-relaxed mb-6">
                I am a critical thinker and problem solver who remains calm and composed under pressure.
                My creative approach to challenges, combined with adaptability and commitment to
                high-quality engineering, drives me to explore quantum computing, cybersecurity, and
                immersive virtual reality experiences.
              </p>
            </div>

            <div className="border-t border-purple-300/15 pt-6">
              <p className="text-xs font-mono tracking-[0.16em] uppercase text-sky-300/85 mb-3">
                Core Interests
              </p>
              <p className="text-sm md:text-base text-slate-200 leading-relaxed">
                Quantum Computing <span className="text-purple-300/60 mx-1.5">·</span>
                Cryptanalysis <span className="text-purple-300/60 mx-1.5">·</span>
                Cybersecurity <span className="text-purple-300/60 mx-1.5">·</span>
                Virtual Reality <span className="text-purple-300/60 mx-1.5">·</span>
                Blockchain <span className="text-purple-300/60 mx-1.5">·</span>
                Ethical Hacking
              </p>
            </div>
          </FocusFrame>
        </div>

        {/* Second row: Education, Key Attributes & Leadership */}
        <div className="grid lg:grid-cols-2 gap-8 items-stretch">
          <FocusFrame accent="cyan" className="p-8" delay={0.1}>
            <h3 className="font-display text-2xl font-bold text-white mb-6">
              Education
            </h3>
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2">
                <div>
                  <h4 className="font-display text-lg font-semibold text-sky-300">
                    B.E. Computer Science and Engineering
                  </h4>
                  <p className="text-slate-300 text-sm mt-1">
                    Sri Sivasubramaniya Nadar College of Engineering
                  </p>
                  <p className="font-mono text-xs text-purple-300 mt-1.5 tabular-nums">
                    CGPA 8.299 / 10
                  </p>
                </div>
                <span className="font-mono text-sm text-purple-200/90 tabular-nums shrink-0">
                  2023 – 2027
                </span>
              </div>

              <div className="border-t border-purple-300/15 pt-5 flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2">
                <div>
                  <h4 className="font-display text-lg font-semibold text-sky-300">
                    12th Grade · Science Stream
                  </h4>
                  <p className="text-slate-300 text-sm mt-1">
                    Mount Saint Joseph Matriculation Higher Secondary School, Tiruvannamalai
                  </p>
                  <p className="font-mono text-xs text-purple-300 mt-1.5 tabular-nums">
                    Score 92.5%
                  </p>
                  <p className="text-slate-400 text-xs mt-1">
                    Mathematics · Physics · Chemistry · Biology
                  </p>
                </div>
                <span className="font-mono text-sm text-purple-200/90 tabular-nums shrink-0">
                  2023
                </span>
              </div>
            </div>
          </FocusFrame>

          <FocusFrame accent="rose" className="p-8" delay={0.18}>
            <h3 className="font-display text-2xl font-bold text-white mb-6">
              Leadership &amp; Attributes
            </h3>

            <div className="space-y-5 mb-7">
              <div>
                <h4 className="font-display text-lg font-semibold text-sky-300">
                  Placement and Training Coordinator
                </h4>
                <p className="text-slate-300 text-sm mt-1">
                  SSN CSE-2027 · Coordinated placement drives and training workshops for students.
                </p>
              </div>
              <div className="border-t border-purple-300/15 pt-5">
                <h4 className="font-display text-lg font-semibold text-sky-300">
                  Volunteer, National Service Scheme (NSS)
                </h4>
                <p className="text-slate-300 text-sm mt-1">
                  SSN CSE-2027 · Completed 100+ hours of community service through NSS initiatives.
                </p>
              </div>
            </div>

            <div className="border-t border-purple-300/15 pt-5">
              <p className="text-xs font-mono tracking-[0.16em] uppercase text-purple-300/85 mb-2.5">
                Working Style
              </p>
              <p className="text-sm text-slate-300">
                Critical Thinker <span className="text-sky-300/50 mx-1">·</span>
                Problem Solver <span className="text-sky-300/50 mx-1">·</span>
                Calm &amp; Composed <span className="text-sky-300/50 mx-1">·</span>
                Creative <span className="text-sky-300/50 mx-1">·</span>
                Adaptable <span className="text-sky-300/50 mx-1">·</span>
                Quality-Focused
              </p>
            </div>
          </FocusFrame>
        </div>
      </div>
    </section>
  );
};

export default About;