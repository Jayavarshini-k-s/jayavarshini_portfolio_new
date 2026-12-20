import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Award, ExternalLink, Linkedin, X, BookOpen, Cpu } from 'lucide-react';
import FocusFrame from './FocusFrame';
import SectionHeading from './SectionHeading';
import PdfCanvasPreview from './PdfCanvasPreview';

const certifications = [
  {
    title: 'Quantum Algorithms and Cryptography',
    issuer: 'IIT Madras',
    date: '2025',
    description:
      'Comprehensive understanding of quantum computing principles, quantum circuits, and the Qiskit framework.',
    skills: ['Quantum Circuits', 'Qiskit', 'Quantum Algorithms', 'IBM Composer'],
    file: '/Certificates/Quantum Algorithms and Cryptography.pdf',
    accent: 'cyan' as const,
  },
  {
    title: 'Ethical Hacking',
    issuer: 'IIT Kharagpur',
    date: '2024',
    description:
      'Foundational knowledge in ethical hacking methodologies, penetration testing, and cybersecurity practices.',
    skills: ['Penetration Testing', 'Network Security', 'Kali Linux', 'Wireshark'],
    file: '/Certificates/Ethical HackingCertificate.pdf',
    accent: 'rose' as const,
  },
  {
    title: 'Foundations of Cybersecurity',
    issuer: 'Coursera',
    date: '2024',
    description:
      'Foundational knowledge in cybersecurity concepts, modern digital threats, and defensive tooling.',
    skills: ['Python', 'Data Analysis', 'Security Foundations', 'Cyber Tools'],
    file: '/Certificates/CyberSecurity_Coursera_Certificate.pdf',
    accent: 'violet' as const,
  },
  {
    title: 'Blockchain Technology Fundamentals',
    issuer: 'Hyperledger Foundation',
    date: '2023',
    description:
      'Understanding of blockchain architecture, smart contracts, and decentralized application development.',
    skills: ['Blockchain', 'Smart Contracts', 'DeFi'],
    file: '/Certificates/Blockchain and its Applications.pdf',
    accent: 'violet' as const,
  },
  {
    title: 'Introduction to Ethereum Blockchain',
    issuer: 'Coursera',
    date: '2023',
    description:
      'Practical introduction to Ethereum architecture, smart contracts, and decentralized application fundamentals.',
    skills: ['Ethereum', 'Solidity', 'Smart Contracts', 'Web3'],
    file: '/Certificates/Coursera 4OMKX9QJZLYA_Intorduction_to_Ethereum_Blockchain.pdf',
    accent: 'cyan' as const,
  },
  {
    title: 'Privacy and Security in Online Social Media',
    issuer: 'IIT Madras',
    date: '2024',
    description:
      'In-depth study of privacy risks, data security, and protective mechanisms in online social networks.',
    skills: ['Privacy', 'Data Security', 'Social Engineering', 'Network Analysis'],
    file: '/Certificates/Privacy and Security in Online Social Media.pdf',
    accent: 'rose' as const,
  },
];

const workshops = [
  {
    title: 'IoT and Robotics Workshop',
    issuer: 'SSN College of Engineering',
    date: '2024',
    description:
      'Hands-on pre-conference workshop covering Internet of Things concepts, sensor integration, and robotics hardware-software interaction.',
    skills: ['IoT', 'Robotics', 'Sensors', 'Embedded Systems'],
    file: '/Certificates/Workshops/IOT and Robotics workshop.pdf',
    icon: <Cpu size={18} />,
    accent: 'cyan' as const,
  },
  {
    title: 'Understanding Climate Change',
    issuer: 'The American Center, Chennai',
    date: '2024',
    description:
      'Interdisciplinary workshop exploring climate science, policy frameworks, and sustainable technology solutions.',
    skills: ['Climate Science', 'Sustainability', 'Policy', 'Research'],
    file: '/Certificates/Workshops/Understanding Climate change workshop IITM.pdf',
    icon: <BookOpen size={18} />,
    accent: 'violet' as const,
  },
];

const getFileUrl = (filePath: string) => {
  if (filePath.startsWith('http://') || filePath.startsWith('https://')) {
    return filePath;
  }
  const cleanPath = filePath.startsWith('/') ? filePath.slice(1) : filePath;
  return `${import.meta.env.BASE_URL}${cleanPath}`;
};

const Certifications: React.FC = () => {
  const [modal, setModal] = useState<{ file: string; title: string } | null>(null);

  useEffect(() => {
    if (!modal) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setModal(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [modal]);

  return (
    <section id="certifications" className="relative py-24 md:py-32">
      <div className="max-w-6xl mx-auto px-5 md:px-8">
        <SectionHeading
          kicker="Certification"
          lead="Certifications &"
          outline="Workshops"
          caption="Verified certifications across quantum computing, cybersecurity, blockchain, and interdisciplinary engineering."
        />

        {/* Certifications Grid with live PDF canvas previews */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-16 items-stretch">
          {certifications.map((cert, index) => {
            const pdfUrl = getFileUrl(cert.file);
            return (
              <FocusFrame key={cert.title} accent={cert.accent} delay={index * 0.05} className="w-full">
                <div className="relative w-full aspect-[4/3] bg-white overflow-hidden border-b border-purple-300/15">
                  <PdfCanvasPreview src={pdfUrl} title={cert.title} maxWidth={600} />
                  <button
                    type="button"
                    onClick={() => setModal({ file: cert.file, title: cert.title })}
                    aria-label={`View ${cert.title} certificate`}
                    className="absolute inset-0 bg-[#0b0618]/0 hover:bg-[#0b0618]/45 flex items-center justify-center opacity-0 hover:opacity-100 focus-visible:opacity-100 transition-all duration-200"
                  >
                    <span className="px-4 py-2 font-display text-xs font-semibold tracking-wide text-slate-950 bg-sky-300 rounded-md shadow-lg">
                      View Certificate
                    </span>
                  </button>
                </div>

                <div className="p-6 flex flex-col flex-1">
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <Award size={18} className="text-sky-300 shrink-0" />
                    <span className="font-mono text-[11px] text-purple-200/85 tabular-nums text-right">
                      {cert.issuer} · {cert.date}
                    </span>
                  </div>

                  <h3 className="font-display text-lg font-bold text-white leading-snug mb-2">
                    {cert.title}
                  </h3>

                  <p className="text-sm text-slate-300/90 leading-relaxed mb-4 flex-1">
                    {cert.description}
                  </p>

                  <p className="text-xs text-purple-200/75 mb-5">
                    {cert.skills.join(' · ')}
                  </p>

                  <button
                    type="button"
                    onClick={() => setModal({ file: cert.file, title: cert.title })}
                    className="w-full inline-flex items-center justify-center gap-2 py-2.5 rounded-md font-display text-xs font-semibold tracking-wide text-sky-200 hover:text-slate-950 bg-white/5 hover:bg-sky-300 border border-purple-300/20 hover:border-sky-300 transition-all duration-200"
                  >
                    <ExternalLink size={14} />
                    <span>Open Certificate</span>
                  </button>
                </div>
              </FocusFrame>
            );
          })}
        </div>

        {/* Workshops Row with live PDF canvas previews */}
        <div className="mb-12">
          <h3 className="font-display text-2xl md:text-3xl font-bold text-center text-white mb-8">
            Workshops &amp; <span className="text-earth-outline">Events</span>
          </h3>
          <div className="max-w-4xl mx-auto grid sm:grid-cols-2 gap-6 items-stretch">
            {workshops.map((ws, index) => {
              const pdfUrl = getFileUrl(ws.file);
              return (
                <FocusFrame key={ws.title} accent={ws.accent} delay={index * 0.08} className="w-full">
                  <div className="relative w-full aspect-[4/3] bg-white overflow-hidden border-b border-purple-300/15">
                    <PdfCanvasPreview src={pdfUrl} title={ws.title} maxWidth={700} />
                    <button
                      type="button"
                      onClick={() => setModal({ file: ws.file, title: ws.title })}
                      aria-label={`View ${ws.title} certificate`}
                      className="absolute inset-0 bg-[#0b0618]/0 hover:bg-[#0b0618]/45 flex items-center justify-center opacity-0 hover:opacity-100 focus-visible:opacity-100 transition-all duration-200"
                    >
                      <span className="px-4 py-2 font-display text-xs font-semibold tracking-wide text-slate-950 bg-sky-300 rounded-md shadow-lg">
                        View Certificate
                      </span>
                    </button>
                  </div>

                  <div className="p-6 flex flex-col flex-1">
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <div className="text-sky-300 shrink-0">{ws.icon}</div>
                      <span className="font-mono text-[11px] text-purple-200/80 tabular-nums text-right">
                        {ws.issuer} · {ws.date}
                      </span>
                    </div>
                    <h4 className="font-display text-lg font-bold text-white mb-2">
                      {ws.title}
                    </h4>
                    <p className="text-sm text-slate-300 leading-relaxed mb-4 flex-1">
                      {ws.description}
                    </p>
                    <p className="text-xs text-purple-200/75 mb-5">
                      {ws.skills.join(' · ')}
                    </p>
                    <button
                      type="button"
                      onClick={() => setModal({ file: ws.file, title: ws.title })}
                      className="w-full inline-flex items-center justify-center gap-2 py-2.5 rounded-md font-display text-xs font-semibold tracking-wide text-sky-200 hover:text-slate-950 bg-white/5 hover:bg-sky-300 border border-purple-300/20 hover:border-sky-300 transition-all duration-200"
                    >
                      <ExternalLink size={14} />
                      <span>Open Certificate</span>
                    </button>
                  </div>
                </FocusFrame>
              );
            })}
          </div>
        </div>

        {/* Quiet Continuous Learning callout */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="text-center"
        >
          <a
            href="https://www.linkedin.com/in/jayavarshini-k-s/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 font-display text-sm font-semibold tracking-wide text-slate-100 bg-white/5 hover:bg-sky-300 hover:text-slate-950 border border-purple-300/30 hover:border-sky-300 rounded-md transition-all duration-200 whitespace-nowrap"
          >
            <Linkedin size={16} />
            <span>More certifications on LinkedIn</span>
          </a>
        </motion.div>
      </div>

      {/* Smooth animated Certificate Viewer Modal using high-res PDF canvas */}
      <AnimatePresence>
        {modal && (
          <motion.div
            key="pdf-modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setModal(null)}
            className="fixed inset-0 z-[100] bg-[#06030f]/85 backdrop-blur-md flex items-center justify-center p-4"
          >
            <motion.div
              key="pdf-modal-panel"
              initial={{ opacity: 0, scale: 0.94, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-labelledby="pdf-modal-title"
              className="relative w-full max-w-4xl rounded-2xl bg-[#110828] border border-sky-300/35 shadow-[0_30px_90px_rgba(0,0,0,0.8)] overflow-hidden"
            >
              <div className="flex items-center justify-between px-6 py-4 border-b border-purple-300/20 bg-[#170c36]">
                <h3
                  id="pdf-modal-title"
                  className="font-display text-lg font-bold text-white truncate pr-4"
                >
                  {modal.title}
                </h3>
                <div className="flex items-center gap-2 shrink-0">
                  <a
                    href={encodeURI(getFileUrl(modal.file))}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-display font-semibold bg-sky-400/15 hover:bg-sky-300 text-sky-200 hover:text-slate-950 rounded-md border border-sky-300/30 transition-colors"
                  >
                    <ExternalLink size={14} />
                    <span>Open PDF</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => setModal(null)}
                    aria-label="Close certificate viewer"
                    className="p-1.5 rounded-md bg-white/5 hover:bg-white/15 text-slate-300 hover:text-white transition-colors"
                  >
                    <X size={18} />
                  </button>
                </div>
              </div>
              <div className="w-full max-h-[76vh] bg-[#0b0618] p-4 flex items-center justify-center overflow-auto">
                <div className="w-full aspect-[4/3] max-h-[70vh] rounded-lg overflow-hidden shadow-2xl bg-white">
                  <PdfCanvasPreview src={getFileUrl(modal.file)} title={modal.title} maxWidth={1400} />
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Certifications;