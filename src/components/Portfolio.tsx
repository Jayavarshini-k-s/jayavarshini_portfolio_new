import React, { useState } from 'react';
import { ExternalLink, Github, X, Eye } from 'lucide-react';

const Portfolio: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<any>(null);

  const projects = [
    {
      id: 1,
      title: 'Olipop-Inspired Parallax Scroll Experience',
      category: 'Web Development',
      description: 'A fully responsive, single-page promotional website with cinematic scroll-based animations and dynamic content system',
      longDescription: 'A fully responsive, single-page promotional website built from the ground up to showcase a modern soda brand. The core of the project is a highly engaging, full-screen hero section that features a cinematic animation sequence linked directly to the user\'s scroll position. I was responsible for developing the entire front-end, which included architecting the React component structure, implementing the scroll-based animation logic using React hooks, and styling the application with Tailwind CSS. A key feature is the dynamic content system that allows for easy swapping of product "flavors," which updates the theme, text, and the entire animation sequence in real-time, complete with loading indicators for a smooth user experience.',
      technologies: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'ShadCN UI', 'Canvas API', 'Firebase Hosting'],
      image: 'https://images.pexels.com/photos/270348/pexels-photo-270348.jpeg?auto=compress&cs=tinysrgb&w=800',
      features: [
        'Cinematic scroll-based animation sequences',
        'Dynamic content system with real-time theme switching',
        'Fully responsive design with mobile optimization',
        'Component-based React architecture',
        'Static site generation for optimal performance',
        'Canvas API integration for smooth animations',
      ],
      challenges: 'Implemented complex scroll-based animations using React hooks and Canvas API, creating a seamless connection between user scroll position and animation frames. Built a dynamic content system that allows real-time flavor switching with smooth loading transitions. Optimized for performance using Next.js static generation and deployed on Firebase Hosting.',
      liveUrl: 'http://jayavarshini-k-s.github.io/CoolDrinks_AI_website/',
      github: 'https://github.com/Jayavarshini-k-s/CoolDrinks_AI_website',
      date: '2024'
    },
    {
      id: 2,
      title: 'Quantum Caesar Cipher Breaker using Grover\'s Algorithm',
      category: 'Quantum Computing',
      description: 'Quantum circuit using Grover\'s algorithm to recover secret keys in Caesar cipher encryption',
      longDescription: 'Developed a quantum circuit using Grover\'s algorithm to recover the secret key in Caesar cipher encryption. Modeled the key search as a quantum unstructured search problem using an oracle-based approach. Constructed modular adder and comparator circuits to build an efficient phase oracle for key marking.',
      technologies: ['Qiskit', 'IBM Q', 'Python', 'Quantum Circuits'],
      image: 'https://images.pexels.com/photos/8566526/pexels-photo-8566526.jpeg?auto=compress&cs=tinysrgb&w=800',
      features: [
        'Oracle-based quantum search approach',
        'Modular adder and comparator circuits',
        'Quadratic speedup over classical methods',
        'IBM Q backend simulation with visualization',
      ],
      challenges: 'Achieved quadratic speedup over classical brute-force, reducing time complexity from O(N) to O(√N). Simulated on IBM Q backend with visualization of amplitude amplification and measurement histograms.',
      github: 'https://github.com/Jayavarshini-k-s/Ceaser_cipher_quantum',
      date: 'June 2025'
    },
    {
      id: 3,
      title: 'SentinelAI – AI-Powered Code Security Auditor',
      category: 'AI & Security',
      description: 'AI-driven platform that scans source code for security vulnerabilities using LLM-based reasoning combined with static analysis',
      longDescription: 'Built an AI-driven platform that scans source code for security vulnerabilities using LLM-based reasoning (CodeLlama/GPT-4) combined with traditional static analysis tools (Bandit). This hackathon project was developed in just 2 days as part of the GenAI for Security Track, showcasing the power of combining AI with cybersecurity.',
      technologies: ['Streamlit', 'Python', 'FastAPI', 'GPT-4', 'Hugging Face', 'Bandit', 'Semgrep', 'PyTorch'],
      image: 'https://images.pexels.com/photos/5380664/pexels-photo-5380664.jpeg?auto=compress&cs=tinysrgb&w=800',
      features: [
        'LLM-based vulnerability detection with CodeLlama/GPT-4',
        'Lightweight Streamlit frontend for code upload',
        'AI-driven risk scoring system with severity prioritization',
        'Plain-English explanations for detected vulnerabilities',
        'AI-corrected secure code download functionality',
        'Integration of traditional static analysis tools',
      ],
      challenges: 'Developed in just 2 days during a hackathon, combining cutting-edge LLM technology with traditional security tools. Implemented explainability features to make AI-detected vulnerabilities understandable to developers, while maintaining high accuracy in threat detection and prioritization.',
      github: 'https://github.com/Priyadeara2427/SentinelAI',
      date: 'April 2025 - Hackathon Project',
      teamProject: true
    },
    {
      id: 4,
      title: 'Interactive Astronomical Learning Kit Using Virtual Reality',
      category: 'Virtual Reality',
      description: 'Immersive VR application simulating solar system environment for interactive celestial exploration',
      longDescription: 'Developed an immersive VR application simulating a solar system environment, enabling interactive exploration of celestial bodies. Implemented a scene-switching UI with buttons representing each celestial body, navigable via VR controllers or mouse input.',
      technologies: ['Unity', 'XR Interaction Toolkit', 'C#', 'VR Controllers'],
      image: 'https://images.pexels.com/photos/8566473/pexels-photo-8566473.jpeg?auto=compress&cs=tinysrgb&w=800',
      features: [
        'Scene-switching UI for celestial bodies',
        'VR controller and mouse input support',
        'Educational pop-up windows for planets',
        'Cross-platform VR and non-VR support',
      ],
      challenges: 'Integrated Unity\'s XR Interaction Toolkit and Input System for seamless support across VR and non-VR platforms while maintaining educational value.',
      date: '2025 - In Progress'
    },
    {
      id: 8,
      title: 'Santorini Board Game Using Artificial Intelligence',
      category: 'AI & Security',
      description: 'Full AI module for Santorini board game using Minimax algorithm with Alpha-Beta pruning',
      longDescription: 'Using Godot Gaming Engine developed a full AI module for the Santorini board game using the Minimax algorithm enhanced with Alpha-Beta pruning to efficiently explore the game tree. Implemented complete game mechanics including legal moves, building actions, and win-condition evaluation.',
      technologies: ['Godot', 'GDscript', 'Artificial Intelligence', 'Minimax', 'Alpha-Beta Pruning'],
      image: 'https://images.pexels.com/photos/163064/play-stone-network-networked-interactive-163064.jpeg?auto=compress&cs=tinysrgb&w=800',
      features: [
        'Minimax algorithm with Alpha-Beta pruning',
        'Complete game mechanics implementation',
        'Domain-specific heuristic function',
        'Win-condition evaluation',
      ],
      challenges: 'Designed a domain-specific heuristic function considering tower levels, mobility, block opportunities, and potential winning moves to efficiently explore the game tree.',
      date: 'June 2025'
    },
    {
      id: 5,
      title: 'Campus Event Management System',
      category: 'Web Development',
      description: 'Campus event management system for viewing, registering, and tracking events with admin controls',
      longDescription: 'Developed a comprehensive campus event management system enabling users to view, register, and track events while allowing admins to manage event listings efficiently. Implemented user registration and event enrollment with duplication checks.',
      technologies: ['Spring Boot', 'Thymeleaf', 'Java', 'MySQL', 'Maven'],
      image: 'https://images.pexels.com/photos/1181406/pexels-photo-1181406.jpeg?auto=compress&cs=tinysrgb&w=800',
      features: [
        'User event registration and tracking',
        'Admin event management dashboard',
        'Duplication checks for enrollments',
        'Efficient database operations',
      ],
      challenges: 'Implementing robust user registration system with duplication checks while maintaining efficient database performance and user-friendly interface.',
      liveUrl: 'https://gatherverse-1.onrender.com',
      github: 'https://github.com/Jayavarshini-k-s/GatherVerse',
      date: 'Nov 2024'
    },
    {
      id: 6,
      title: 'Fitness Diet App',
      category: 'Mobile Development',
      description: 'Flutter-based mobile application providing structured diet recommendations for fitness users',
      longDescription: 'Built a Flutter-based mobile application to provide structured diet recommendations and food details for fitness-focused users. Implemented search functionality and categorized food sections for food benefits.',
      technologies: ['Flutter', 'Dart', 'Mobile Development', 'UI/UX'],
      image: 'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=800',
      features: [
        'Structured diet recommendations',
        'Food search functionality',
        'Categorized food sections',
        'Fitness-focused nutrition guidance',
      ],
      challenges: 'Creating an intuitive mobile interface for complex nutritional data while ensuring accurate diet recommendations for diverse fitness goals.',
      github: 'https://github.com/Jayavarshini-k-s/Fitness_diet_App',
      date: 'April 2025'
    },
    {
      id: 7,
      title: 'Hospital Management System',
      category: 'Desktop Application',
      description: 'GUI-based hospital management application for efficient patient record management',
      longDescription: 'Developed a GUI-based hospital management application to manage patient records efficiently. Implemented core CRUD operations with real-time database connectivity and integrated SQLPlus for backend data storage and retrieval.',
      technologies: ['Java', 'Oracle SQL', 'NetBeans', 'Java Swing', 'JDBC'],
      image: 'https://images.pexels.com/photos/263402/pexels-photo-263402.jpeg?auto=compress&cs=tinysrgb&w=800',
      features: [
        'Patient record management',
        'Core CRUD operations',
        'Real-time database connectivity',
        'User-friendly GUI interface',
      ],
      challenges: 'Ensuring efficient database operations while maintaining data integrity and providing an intuitive interface for healthcare professionals.',
      github: 'https://github.com/Jayavarshini-k-s/Hospital_Management_System',
      date: 'April 2025'
    },
    {
      id: 9,
      title: 'VAPT Automation & Orchestration Framework',
      category: 'AI & Security',
      description: 'A Linux-first, offline Vulnerability Assessment and Penetration Testing (VAPT) framework designed for real-world security analysts.',
      longDescription: 'A Linux-first, offline Vulnerability Assessment and Penetration Testing (VAPT) framework designed for real-world security analysts. It consolidates multiple scanning methodologies into a single, modular, plugin-based platform. Built to automate the workflow of a security analyst with a privacy-guaranteed local SQLite database and a premium local dashboard with real-time SSE progress tracking. Features offline CVE correlation using NVD datasets and an automated injection engine using sqlmap.',
      technologies: ['Python', 'FastAPI', 'SQLite', 'sqlmap'],
      image: 'https://images.pexels.com/photos/5474295/pexels-photo-5474295.jpeg?auto=compress&cs=tinysrgb&w=800',
      features: [
        'Offline First Architecture',
        'Reconnaissance & Fingerprinting',
        'Offline Vulnerability Correlation',
        'Automated Injection Engine',
        'Local Dashboard with Real-time Tracking',
      ],
      challenges: 'Designing a completely offline VAPT tool that provides automated vulnerability correlations without relying on external cloud APIs, while offering a modern real-time tracking dashboard.',
      github: 'https://github.com/Jayavarshini-k-s/vapt-scanner',
      date: 'July 2026'
    },
  ];

  const categories = ['All', 'Quantum Computing', 'AI & Security', 'Virtual Reality', 'Web Development', 'Mobile Development', 'Desktop Application'];
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredProjects = activeCategory === 'All'
    ? projects
    : projects.filter(project => project.category === activeCategory);

  return (
    <section id="portfolio" className="py-20 bg-transparent">
      <div className="container mx-auto px-4">
        <div className="reveal text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-black mb-4 tracking-tight">
            My <span className="text-outline">Projects</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Innovative projects showcasing expertise in emerging technologies
          </p>
        </div>

        {/* Category Filter */}
        <div className="reveal delay-100 flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-6 py-3 rounded-full font-medium transition-all duration-300 ${activeCategory === category
                  ? 'bg-gradient-to-r from-cyan-500 to-purple-500 text-white shadow-lg'
                  : 'bg-gray-700 text-gray-300 hover:bg-gray-600 hover:text-white'
                }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="reveal delay-200 group bg-white/5 backdrop-blur-md rounded-2xl overflow-hidden border border-white/10 hover:border-cyan-400/50 transition-all duration-300 transform hover:scale-105 shadow-xl"
            >
              <div className="relative overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-transparent to-transparent" />
                <div className="absolute top-4 right-4">
                  <span className="px-3 py-1 bg-cyan-500/20 text-cyan-300 rounded-full text-sm border border-cyan-400/30">
                    {project.category}
                  </span>
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-xl font-bold text-white mb-3">{project.title}</h3>
                <p className="text-gray-300 mb-4 line-clamp-3">{project.description}</p>

                <div className="flex flex-wrap gap-2 mb-4">
                  {project.technologies.slice(0, 3).map((tech, index) => (
                    <span
                      key={index}
                      className="px-2 py-1 bg-gray-700/50 text-gray-300 rounded text-xs"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={() => setSelectedProject(project)}
                    className="flex-1 px-4 py-2 bg-gradient-to-r from-cyan-500/20 to-purple-500/20 hover:from-cyan-500/30 hover:to-purple-500/30 border border-cyan-400/30 hover:border-cyan-400/50 rounded-lg transition-all duration-300 text-cyan-400 hover:text-cyan-300 text-sm"
                  >
                    View Details
                  </button>
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 rounded-lg transition-colors"
                      title="View Live Site"
                    >
                      <Eye size={16} className="text-white" />
                    </a>
                  )}
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 bg-gray-700 hover:bg-gray-600 rounded-lg transition-colors"
                      title="View Source Code"
                    >
                      <Github size={16} className="text-gray-300" />
                    </a>
                  )}

                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Project Modal */}
        {selectedProject && (
          <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4">
            <div className="bg-gray-900 rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto border border-gray-700">
              <div className="relative">
                <img
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  className="w-full h-64 object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-transparent to-transparent" />
                <button
                  onClick={() => setSelectedProject(null)}
                  className="absolute top-4 right-4 p-2 bg-gray-800/80 hover:bg-gray-700 rounded-full transition-colors"
                >
                  <X size={20} className="text-gray-300" />
                </button>
              </div>

              <div className="p-8">
                <div className="flex items-center gap-4 mb-6">
                  <span className="px-3 py-1 bg-cyan-500/20 text-cyan-300 rounded-full text-sm border border-cyan-400/30">
                    {selectedProject.category}
                  </span>
                  {selectedProject.teamProject && (
                    <span className="px-3 py-1 bg-purple-500/20 text-purple-300 rounded-full text-sm border border-purple-400/30">
                      Team Project
                    </span>
                  )}
                  <h3 className="text-3xl font-bold text-white">{selectedProject.title}</h3>
                </div>

                <p className="text-gray-300 mb-6 leading-relaxed">
                  {selectedProject.longDescription}
                </p>

                <div className="grid md:grid-cols-2 gap-8 mb-8">
                  <div>
                    <h4 className="text-xl font-semibold text-cyan-400 mb-4">Key Features</h4>
                    <ul className="space-y-2">
                      {selectedProject.features.map((feature: string, index: number) => (
                        <li key={index} className="flex items-center gap-2">
                          <div className="w-2 h-2 bg-gradient-to-r from-cyan-400 to-purple-500 rounded-full" />
                          <span className="text-gray-300">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="text-xl font-semibold text-cyan-400 mb-4">Technologies</h4>
                    <div className="flex flex-wrap gap-2 mb-6">
                      {selectedProject.technologies.map((tech: string, index: number) => (
                        <span
                          key={index}
                          className="px-3 py-1 bg-gray-700/50 text-gray-300 rounded-full text-sm border border-gray-600"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mb-8">
                  <h4 className="text-xl font-semibold text-cyan-400 mb-4">Challenges & Solutions</h4>
                  <p className="text-gray-300 leading-relaxed">{selectedProject.challenges}</p>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-4">
                  {selectedProject.liveUrl && (
                    <a
                      href={selectedProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 rounded-lg transition-all duration-300 text-white font-medium"
                    >
                      <Eye size={20} />
                      <span>View Live Site</span>
                      <ExternalLink size={16} />
                    </a>
                  )}
                  {selectedProject.github && (
                    <a
                      href={selectedProject.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 px-6 py-3 bg-gray-700 hover:bg-gray-600 border border-gray-600 hover:border-cyan-400 rounded-lg transition-all duration-300 text-gray-300 hover:text-white font-medium"
                    >
                      <Github size={20} />
                      <span>View Source</span>
                      <ExternalLink size={16} />
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default Portfolio;