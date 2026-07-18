import React, { useState } from 'react';
import { Award, ExternalLink, Calendar, CheckCircle, Linkedin, X, BookOpen, Cpu } from 'lucide-react';

/* ─────────────── Certificate data ─────────────── */
const certifications = [
  {
    title: 'Quantum Algorithms and Cryptography',
    issuer: 'IIT Madras',
    date: '2025',
    status: 'Completed',
    description:
      'Comprehensive understanding of quantum computing principles, quantum circuits, and Qiskit framework.',
    skills: ['Quantum Circuits', 'Qiskit', 'Quantum Algorithms', 'IBM Composer'],
    color: 'from-blue-400 to-cyan-500',
    file: '/Certificates/Quantum Algorithms and Cryptography.pdf',
  },
  {
    title: 'Ethical Hacking',
    issuer: 'IIT Kharagpur',
    date: '2024',
    status: 'Completed',
    description:
      'Foundational knowledge in ethical hacking methodologies, penetration testing, and cybersecurity practices.',
    skills: ['Penetration Testing', 'Network Security', 'Vulnerability Assessment', 'Kali Linux', 'Wireshark'],
    color: 'from-red-400 to-orange-500',
    file: '/Certificates/Ethical HackingCertificate.pdf',
  },
  {
    title: 'Foundations of Cybersecurity',
    issuer: 'Coursera',
    date: '2024',
    status: 'Completed',
    description:
      'Foundational knowledge in cybersecurity concepts, attacks in digital age and cybersecurity tools.',
    skills: ['Python', 'Data Analysis', 'Machine Learning', 'Cyber Tools'],
    color: 'from-green-400 to-emerald-500',
    file: '/Certificates/CyberSecurity_Coursera_Certificate.pdf',
  },
  {
    title: 'Blockchain Technology Fundamentals',
    issuer: 'Hyperledger Foundation',
    date: '2023',
    status: 'Completed',
    description:
      'Understanding of blockchain architecture, smart contracts, and decentralized application development.',
    skills: ['Blockchain', 'Smart Contracts', 'DeFi'],
    color: 'from-purple-400 to-indigo-500',
    file: '/Certificates/Blockchain and its Applications.pdf',
  },
  {
    title: 'Introduction to Ethereum Blockchain',
    issuer: 'Coursera',
    date: '2023',
    status: 'Completed',
    description:
      'Practical introduction to Ethereum architecture, smart contracts, and decentralized application fundamentals.',
    skills: ['Ethereum', 'Solidity', 'Smart Contracts', 'Web3'],
    color: 'from-yellow-400 to-orange-400',
    file: '/Certificates/Coursera 4OMKX9QJZLYA_Intorduction_to_Ethereum_Blockchain.pdf',
  },
  {
    title: 'Privacy and Security in Online Social Media',
    issuer: 'IIT Madras',
    date: '2024',
    status: 'Completed',
    description:
      'In-depth study of privacy risks, data security, and protective mechanisms in online social networks.',
    skills: ['Privacy', 'Data Security', 'Social Engineering', 'Network Analysis'],
    color: 'from-pink-400 to-rose-500',
    file: '/Certificates/Privacy and Security in Online Social Media.pdf',
  },
];

/* ─────────────── Workshop data ─────────────── */
const workshops = [
  {
    title: 'IoT and Robotics Workshop',
    issuer: 'College/Organization',
    date: '2024',
    description:
      'Hands-on workshop covering Internet of Things concepts, sensor integration, and robotics fundamentals including hardware-software interaction.',
    skills: ['IoT', 'Robotics', 'Sensors', 'Embedded Systems'],
    color: 'from-teal-400 to-cyan-500',
    file: '/Certificates/Workshops/IOT and Robotics workshop.pdf',
    icon: <Cpu size={24} className="text-white" />,
  },
  {
    title: 'Understanding Climate Change',
    issuer: 'IIT Madras',
    date: '2024',
    description:
      'Interdisciplinary workshop by IIT Madras exploring climate science, policy frameworks, and sustainable technology solutions.',
    skills: ['Climate Science', 'Sustainability', 'Policy', 'Research'],
    color: 'from-green-400 to-teal-500',
    file: '/Certificates/Workshops/Understanding Climate change workshop IITM.pdf',
    icon: <BookOpen size={24} className="text-white" />,
  },
];



const getFileUrl = (filePath: string) => {
  if (filePath.startsWith('http://') || filePath.startsWith('https://')) {
    return filePath;
  }
  const cleanPath = filePath.startsWith('/') ? filePath.slice(1) : filePath;
  return `${import.meta.env.BASE_URL}${cleanPath}`;
};

/* ─────────────── PDF Modal ─────────────── */
interface ModalProps {
  file: string;
  title: string;
  onClose: () => void;
}

const PdfModal: React.FC<ModalProps> = ({ file, title, onClose }) => (
  <div
    className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
    onClick={onClose}
  >
    <div
      className="relative w-full max-w-4xl bg-gray-900 rounded-2xl border border-gray-700 shadow-2xl overflow-hidden"
      onClick={(e) => e.stopPropagation()}
    >
      {/* Modal header */}
      <div className="flex items-center justify-between px-6 py-4 border-b border-gray-700 bg-gray-800">
        <h3 className="text-lg font-semibold text-white truncate pr-4">{title}</h3>
        <div className="flex items-center gap-3 shrink-0">
          <a
            href={getFileUrl(file)}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1 px-3 py-1.5 text-sm bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-400 rounded-lg border border-cyan-500/30 transition-colors"
          >
            <ExternalLink size={14} />
            Open
          </a>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg bg-gray-700 hover:bg-gray-600 text-gray-300 hover:text-white transition-colors"
          >
            <X size={18} />
          </button>
        </div>
      </div>
      {/* PDF viewer */}
      <iframe
        src={getFileUrl(file) + '#toolbar=1&view=FitH'}
        className="w-full"
        style={{ height: '75vh' }}
        title={title}
      />
    </div>
  </div>
);

/* ─────────────── Certificate Card ─────────────── */
interface CertCardProps {
  cert: (typeof certifications)[0];
  onView: (file: string, title: string) => void;
}

const CertCard: React.FC<CertCardProps> = ({ cert, onView }) => (
  <div className="reveal group bg-white/5 backdrop-blur-md rounded-2xl border border-white/10 hover:border-cyan-400/50 transition-all duration-300 transform hover:scale-[1.02] overflow-hidden flex flex-col shadow-xl">
    {/* PDF Thumbnail */}
    <div className="relative w-full bg-gray-950" style={{ height: '200px' }}>
      <iframe
        src={getFileUrl(cert.file) + '#toolbar=0&navpanes=0&scrollbar=0&view=FitH'}
        className="w-full h-full pointer-events-none"
        title={cert.title + ' preview'}
        loading="lazy"
        scrolling="no"
      />
      {/* Overlay to capture clicks */}
      <button
        onClick={() => onView(cert.file, cert.title)}
        className="absolute inset-0 w-full h-full bg-transparent hover:bg-black/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        aria-label={`View ${cert.title}`}
      >
        <span className="px-4 py-2 bg-cyan-500/90 text-white text-sm font-semibold rounded-full shadow-lg">
          View Certificate
        </span>
      </button>
    </div>

    {/* Card body */}
    <div className="p-6 flex flex-col flex-1">
      {/* Header row */}
      <div className="flex items-start justify-between mb-3">
        <div className={`p-2.5 bg-gradient-to-r ${cert.color} rounded-xl`}>
          <Award size={20} className="text-white" />
        </div>
        <span
          className={`px-2 py-1 rounded-full text-xs font-medium ${
            cert.status === 'Completed'
              ? 'bg-green-500/20 text-green-400 border border-green-500/30'
              : 'bg-yellow-500/20 text-yellow-400 border border-yellow-500/30'
          }`}
        >
          {cert.status}
        </span>
      </div>

      {/* Content */}
      <h3 className="text-lg font-bold text-white mb-1 leading-snug">{cert.title}</h3>
      <div className="flex items-center gap-2 text-cyan-400 mb-2 text-sm">
        <span className="font-medium">{cert.issuer}</span>
        <span className="text-gray-500">•</span>
        <span className="text-gray-400">{cert.date}</span>
      </div>
      <p className="text-gray-300 text-sm leading-relaxed mb-4 flex-1">{cert.description}</p>

      {/* Skills */}
      <div className="flex flex-wrap gap-1.5 mb-4">
        {cert.skills.map((skill, i) => (
          <span
            key={i}
            className="px-2 py-0.5 bg-gray-700/50 text-gray-300 rounded text-xs border border-gray-600"
          >
            {skill}
          </span>
        ))}
      </div>

      {/* View button */}
      <button
        onClick={() => onView(cert.file, cert.title)}
        className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-gray-700/60 hover:bg-gray-700 border border-gray-600 hover:border-cyan-400/60 text-gray-300 hover:text-cyan-400 text-sm font-medium transition-all duration-200"
      >
        <ExternalLink size={14} />
        View Certificate
      </button>
    </div>
  </div>
);

/* ─────────────── Workshop Card ─────────────── */
interface WorkshopCardProps {
  workshop: (typeof workshops)[0];
  onView: (file: string, title: string) => void;
}

const WorkshopCard: React.FC<WorkshopCardProps> = ({ workshop, onView }) => (
  <div className="reveal group bg-white/5 backdrop-blur-md rounded-2xl border border-white/10 hover:border-teal-400/50 transition-all duration-300 transform hover:scale-[1.02] overflow-hidden flex flex-col shadow-xl">
    {/* PDF Thumbnail */}
    <div className="relative w-full bg-gray-950" style={{ height: '200px' }}>
      <iframe
        src={getFileUrl(workshop.file) + '#toolbar=0&navpanes=0&scrollbar=0&view=FitH'}
        className="w-full h-full pointer-events-none"
        title={workshop.title + ' preview'}
        loading="lazy"
        scrolling="no"
      />
      <button
        onClick={() => onView(workshop.file, workshop.title)}
        className="absolute inset-0 w-full h-full bg-transparent hover:bg-black/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        aria-label={`View ${workshop.title}`}
      >
        <span className="px-4 py-2 bg-teal-500/90 text-white text-sm font-semibold rounded-full shadow-lg">
          View Certificate
        </span>
      </button>
    </div>

    {/* Card body */}
    <div className="p-6 flex flex-col flex-1">
      <div className="flex items-start justify-between mb-3">
        <div className={`p-2.5 bg-gradient-to-r ${workshop.color} rounded-xl`}>
          {workshop.icon}
        </div>
        <span className="px-2 py-1 rounded-full text-xs font-medium bg-teal-500/20 text-teal-400 border border-teal-500/30">
          Completed
        </span>
      </div>

      <h3 className="text-lg font-bold text-white mb-1 leading-snug">{workshop.title}</h3>
      <div className="flex items-center gap-2 text-teal-400 mb-2 text-sm">
        <span className="font-medium">{workshop.issuer}</span>
        <span className="text-gray-500">•</span>
        <span className="text-gray-400">{workshop.date}</span>
      </div>
      <p className="text-gray-300 text-sm leading-relaxed mb-4 flex-1">{workshop.description}</p>

      {/* Skills */}
      <div className="flex flex-wrap gap-1.5 mb-4">
        {workshop.skills.map((skill, i) => (
          <span
            key={i}
            className="px-2 py-0.5 bg-gray-700/50 text-gray-300 rounded text-xs border border-gray-600"
          >
            {skill}
          </span>
        ))}
      </div>

      <button
        onClick={() => onView(workshop.file, workshop.title)}
        className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-gray-700/60 hover:bg-gray-700 border border-gray-600 hover:border-teal-400/60 text-gray-300 hover:text-teal-400 text-sm font-medium transition-all duration-200"
      >
        <ExternalLink size={14} />
        View Certificate
      </button>
    </div>
  </div>
);

/* ─────────────── Main Component ─────────────── */
const Certifications: React.FC = () => {
  const [modal, setModal] = useState<{ file: string; title: string } | null>(null);

  const openModal = (file: string, title: string) => setModal({ file, title });
  const closeModal = () => setModal(null);

  return (
    <>
      {/* ── Certifications Section ── */}
      <section id="certifications" className="py-20 bg-transparent">
        <div className="container mx-auto px-4">
          {/* Heading */}
          <div className="reveal text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-black mb-4 tracking-tight">
              Certifications &amp; <span className="text-outline">Credentials</span>
            </h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Professional certifications validating expertise in emerging technologies and cybersecurity
            </p>
          </div>

          {/* Certifications Grid */}
          <div className="w-full grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {certifications.map((cert, index) => (
              <CertCard key={index} cert={cert} onView={openModal} />
            ))}
          </div>

          {/* Call to Action */}
          <div className="reveal mt-8 text-center">
            <div className="bg-white/5 backdrop-blur-md rounded-2xl p-8 border border-white/10 max-w-2xl mx-auto shadow-xl">
              <h3 className="text-2xl font-bold text-white mb-4">Continuous Learning</h3>
              <p className="text-gray-300 mb-6">
                I'm constantly expanding my knowledge and earning new certifications in emerging
                technologies. Stay updated with my latest achievements and professional development.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a
                  href="https://www.linkedin.com/in/jayavarshini-k-s/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 rounded-lg transition-all duration-300"
                >
                  <Linkedin size={20} />
                  <span>Follow on LinkedIn</span>
                </a>
                <button
                  onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                  className="flex items-center justify-center gap-2 px-6 py-3 bg-gray-700 hover:bg-gray-600 border border-gray-600 hover:border-cyan-400 rounded-lg transition-all duration-300"
                >
                  <span>Get In Touch</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Workshops Section ── */}
      <section id="workshops" className="py-20 bg-transparent">
        <div className="container mx-auto px-4">
          {/* Heading */}
          <div className="reveal text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-black mb-4 tracking-tight">
              Workshops &amp; <span className="text-outline">Events</span>
            </h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Hands-on workshops and collaborative learning experiences that broaden my technical and interdisciplinary knowledge
            </p>
          </div>

          {/* Workshop cards — centred with max-width */}
          <div className="max-w-3xl mx-auto grid sm:grid-cols-2 gap-8">
            {workshops.map((workshop, index) => (
              <WorkshopCard key={index} workshop={workshop} onView={openModal} />
            ))}
          </div>
        </div>
      </section>

      {/* ── PDF Modal ── */}
      {modal && <PdfModal file={modal.file} title={modal.title} onClose={closeModal} />}
    </>
  );
};

export default Certifications;