import React from 'react';
import { Mail, MapPin, Github, Linkedin, ArrowUpRight } from 'lucide-react';
import FocusFrame from './FocusFrame';
import SectionHeading from './SectionHeading';

const Contact: React.FC = () => {
  const socialLinks = [
    {
      icon: <Github size={18} />,
      name: 'GitHub',
      link: 'https://github.com/Jayavarshini-k-s',
    },
    {
      icon: <Linkedin size={18} />,
      name: 'LinkedIn',
      link: 'https://www.linkedin.com/in/jayavarshini-k-s/',
    },
  ];

  const areas = [
    'Quantum Computing Research',
    'Cybersecurity Consulting',
    'VR Development Projects',
    'Technical Collaborations',
    'Speaking Engagements',
  ];

  return (
    <section id="contact" className="relative py-24 md:py-32">
      <div className="max-w-5xl mx-auto px-5 md:px-8">
        <SectionHeading
          kicker="Connect"
          lead="Get In"
          outline="Touch"
          caption="Open to collaborations in quantum computing, cybersecurity, virtual reality, and software engineering."
        />

        <div className="grid md:grid-cols-2 gap-6 items-stretch">
          <FocusFrame accent="cyan" className="p-8" delay={0.05}>
            <h3 className="font-display text-2xl font-bold text-white mb-6">
              Direct Channels
            </h3>

            <div className="space-y-4 mb-8">
              <a
                href="mailto:jayavarshiniks1@gmail.com"
                className="flex items-center justify-between gap-4 p-4 rounded-xl bg-white/[0.03] hover:bg-sky-400/10 border border-purple-300/15 hover:border-sky-300/50 transition-all duration-200 group/link"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <Mail size={18} className="text-sky-300 shrink-0" />
                  <div className="min-w-0">
                    <p className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                      Email
                    </p>
                    <p className="text-sm md:text-base text-white truncate">
                      jayavarshiniks1@gmail.com
                    </p>
                  </div>
                </div>
                <ArrowUpRight
                  size={16}
                  className="text-slate-400 group-hover/link:text-sky-300 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-all shrink-0"
                />
              </a>

              <div className="flex items-center gap-3.5 p-4 rounded-xl bg-white/[0.03] border border-purple-300/15">
                <MapPin size={18} className="text-purple-300 shrink-0" />
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                    Location
                  </p>
                  <p className="text-sm md:text-base text-white">
                    Chennai, Tamil Nadu, India
                  </p>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 mt-auto">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-md bg-white/5 hover:bg-sky-300 border border-purple-300/20 hover:border-sky-300 text-slate-200 hover:text-slate-950 text-sm font-medium transition-all duration-200"
                >
                  {social.icon}
                  <span>{social.name}</span>
                </a>
              ))}
            </div>
          </FocusFrame>

          <FocusFrame accent="violet" className="p-8" delay={0.12}>
            <h3 className="font-display text-2xl font-bold text-white mb-6">
              Available For
            </h3>

            <ul className="space-y-3 mb-8">
              {areas.map((item) => (
                <li
                  key={item}
                  className="flex items-center justify-between py-2.5 border-b border-purple-300/15 last:border-b-0 text-sm md:text-base text-slate-200"
                >
                  <span>{item}</span>
                  <span aria-hidden="true" className="w-1.5 h-1.5 bg-sky-300/70 rotate-45" />
                </li>
              ))}
            </ul>

            <a
              href="mailto:jayavarshiniks1@gmail.com"
              className="mt-auto inline-flex items-center justify-center gap-2 px-6 py-3 font-display text-sm font-semibold tracking-wide text-slate-950 bg-sky-300 hover:bg-white rounded-md transition-all duration-200 hover:shadow-[0_0_24px_rgba(56,189,248,0.45)]"
            >
              <span>Send an Email</span>
              <ArrowUpRight size={16} />
            </a>
          </FocusFrame>
        </div>
      </div>
    </section>
  );
};

export default Contact;