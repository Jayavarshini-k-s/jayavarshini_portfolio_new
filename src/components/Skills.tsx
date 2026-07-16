import React, { useState, useEffect } from 'react';
import { 
  Code, Shield, Cpu, Blocks, Database, Globe, 
  Terminal, Coffee, Zap, Smartphone, Brain, 
  Lock, Key, Wifi, Search, Atom, CircuitBoard,
  Monitor, Server, Layers, FileCode, Palette,
  BarChart3, TrendingUp, Calculator, PieChart,
  GitBranch, HardDrive, Leaf, Eye, Image,
  Shield as ShieldIcon, Package, Coins, Truck
} from 'lucide-react';

const Skills: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    const skillsSection = document.getElementById('skills');
    if (skillsSection) {
      observer.observe(skillsSection);
    }

    return () => observer.disconnect();
  }, []);

  const skillCategories = [
    {
      title: 'Programming Languages',
      icon: <Code size={28} />,
      gradient: 'from-blue-400 to-cyan-500',
      skills: [
        { name: 'Python', icon: <Terminal size={16} /> },
        { name: 'Java', icon: <Coffee size={16} /> },
        { name: 'C', icon: <Code size={16} /> },
        { name: 'Qiskit', icon: <Atom size={16} /> },
        { name: 'C#', icon: <Zap size={16} /> },
        { name: 'Javascript', icon: <FileCode size={16} /> },
      ],
    },
    {
      title: 'Cybersecurity',
      icon: <Shield size={28} />,
      gradient: 'from-red-400 to-pink-500',
      skills: [
        { name: 'Ethical Hacking', icon: <Lock size={16} /> },
        { name: 'Cryptoanalysis', icon: <Key size={16} /> },
        { name: 'Network Security', icon: <Wifi size={16} /> },
        { name: 'Penetration Testing', icon: <Search size={16} /> },
      ],
    },
    {
      title: 'Quantum Computing',
      icon: <Cpu size={28} />,
      gradient: 'from-purple-400 to-indigo-500',
      skills: [
        { name: 'Quantum Algorithms', icon: <Brain size={16} /> },
        { name: 'Qiskit Framework', icon: <Atom size={16} /> },
        { name: 'Quantum Circuits', icon: <CircuitBoard size={16} /> },
        { name: 'IBM Quantum', icon: <Cpu size={16} /> },
      ],
    },
    {
      title: 'Web Development',
      icon: <Globe size={28} />,
      gradient: 'from-green-400 to-emerald-500',
      skills: [
        { name: 'React.js', icon: <Atom size={16} /> },
        { name: 'HTML/CSS', icon: <Palette size={16} /> },
        { name: 'SpringBoot', icon: <Layers size={16} /> },
        { name: 'Node.js', icon: <Server size={16} /> },
      ],
    },
    {
      title: 'Mobile & VR Development',
      icon: <Blocks size={28} />,
      gradient: 'from-orange-400 to-yellow-500',
      skills: [
        { name: 'Flutter', icon: <Smartphone size={16} /> },
        { name: 'VR/AR Development', icon: <Monitor size={16} /> },
        { name: 'Unity', icon: <Blocks size={16} /> },
        { name: 'Dart', icon: <Zap size={16} /> },
      ],
    },
    {
      title: 'Data Science & AI',
      icon: <Database size={28} />,
      gradient: 'from-teal-400 to-cyan-500',
      skills: [
        { name: 'Pandas', icon: <BarChart3 size={16} /> },
        { name: 'Scikit-learn', icon: <Brain size={16} /> },
        { name: 'NumPy', icon: <Calculator size={16} /> },
        { name: 'Matplotlib', icon: <PieChart size={16} /> },
      ],
    },
  ];

  return (
    <section id="skills" className="py-20 bg-gray-800">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
            Technical Skills
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Proficiency across cutting-edge technologies and emerging domains
          </p>
        </div>

        {/* Main Skills Grid - 3 columns on desktop */}
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {skillCategories.map((category, categoryIndex) => (
            <div
              key={categoryIndex}
              className="group bg-gray-900/60 backdrop-blur-sm rounded-3xl p-8 border border-gray-700 hover:border-cyan-400/50 transition-all duration-500 transform hover:scale-105 hover:shadow-2xl hover:shadow-cyan-500/10"
            >
              {/* Header */}
              <div className="flex flex-col items-center text-center mb-8">
                <div className={`p-4 bg-gradient-to-r ${category.gradient} rounded-2xl mb-4 group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                  <div className="text-white">
                    {category.icon}
                  </div>
                </div>
                <h3 className="text-xl font-bold text-white group-hover:text-cyan-400 transition-colors duration-300">
                  {category.title}
                </h3>
              </div>

              {/* Skills */}
              <div className="space-y-5">
                {category.skills.map((skill, skillIndex) => (
                  <div key={skillIndex} className="flex items-center justify-between p-3 bg-gray-700/30 rounded-xl border border-gray-600 hover:border-cyan-400/50 transition-all duration-300 group/skill">
                    <div className="flex items-center gap-3">
                      <div className={`p-2 bg-gradient-to-r ${category.gradient} rounded-lg group-hover/skill:scale-110 transition-transform duration-300`}>
                        <div className="text-white">
                          {skill.icon}
                        </div>
                      </div>
                      <span className="text-gray-300 font-medium group-hover/skill:text-white transition-colors duration-300">
                        {skill.name}
                      </span>
                    </div>
                    <div className={`w-3 h-3 bg-gradient-to-r ${category.gradient} rounded-full opacity-60 group-hover/skill:opacity-100 group-hover/skill:scale-125 transition-all duration-300`}>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Additional Technologies Section */}
        <div className="max-w-6xl mx-auto">
          <div className="bg-gradient-to-r from-gray-800/50 to-gray-900/50 backdrop-blur-sm rounded-3xl p-8 border border-gray-700">
            <h3 className="text-3xl font-bold text-center mb-8">
              <span className="bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
                Additional Technologies
              </span>
            </h3>
            
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
              {[
                { name: 'Web3', color: 'from-teal-400 to-cyan-500', icon: <Globe size={16} /> },
                { name: 'Truffle', color: 'from-indigo-400 to-purple-500', icon: <Package size={16} /> },
                { name: 'Express.js', color: 'from-green-400 to-teal-500', icon: <Server size={16} /> },
                { name: 'Kali Linux', color: 'from-red-400 to-pink-500', icon: <ShieldIcon size={16} /> },
                { name: 'Linux', color: 'from-yellow-400 to-orange-500', icon: <Terminal size={16} /> },
                { name: 'MongoDB', color: 'from-green-400 to-emerald-500', icon: <Leaf size={16} /> },
                { name: 'SQLPlus', color: 'from-blue-400 to-indigo-500', icon: <HardDrive size={16} /> },
                { name: 'Wireshark', color: 'from-purple-400 to-pink-500', icon: <Eye size={16} /> },
                { name: 'Blockchain', color: 'from-yellow-400 to-orange-500', icon: <Coins size={16} /> },
                { name: 'Docker', color: 'from-blue-400 to-cyan-500', icon: <Truck size={16} /> },
                { name: 'Git/GitHub', color: 'from-orange-400 to-red-500', icon: <GitBranch size={16} /> },
                { name: 'Godot / GDscript', color: 'from-blue-400 to-indigo-500', icon: <Monitor size={16} /> },
                { name: 'Ganache', color: 'from-yellow-400 to-orange-500', icon: <Coins size={16} /> },
                { name: 'Oracle DB / JDBC', color: 'from-red-400 to-pink-500', icon: <HardDrive size={16} /> },
                { name: 'Java Swing / C++', color: 'from-cyan-400 to-blue-500', icon: <Code size={16} /> },
                { name: 'Adobe Photoshop', color: 'from-cyan-400 to-blue-500', icon: <Image size={16} /> },
              ].map((tech, index) => (
                <div
                  key={index}
                  className="group relative bg-gray-700/30 border border-gray-600 rounded-2xl p-4 text-center hover:border-transparent transition-all duration-300 transform hover:scale-105 overflow-hidden"
                >
                  <div className={`absolute inset-0 bg-gradient-to-r ${tech.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300 rounded-2xl`}></div>
                  <div className={`absolute inset-0 border-2 border-transparent bg-gradient-to-r ${tech.color} rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300`}></div>
                  <div className="relative flex flex-col items-center gap-2">
                    <div className={`p-2 bg-gradient-to-r ${tech.color} rounded-lg group-hover:scale-110 transition-transform duration-300`}>
                      <div className="text-white">
                        {tech.icon}
                      </div>
                    </div>
                    <span className="text-gray-300 font-medium text-sm group-hover:text-white transition-colors duration-300">
                      {tech.name}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Skills Summary */}
        <div className="mt-16 text-center">
          <div className="max-w-4xl mx-auto bg-gradient-to-r from-cyan-500/10 to-purple-500/10 rounded-3xl p-8 border border-cyan-400/20">
            <h4 className="text-2xl font-bold text-cyan-400 mb-4">Expertise Summary</h4>
            <p className="text-gray-300 leading-relaxed">
              With a strong foundation in quantum computing, cybersecurity, and emerging technologies, 
              I bring a unique blend of theoretical knowledge and practical implementation skills. 
              My expertise spans from low-level programming to cutting-edge quantum algorithms, 
              making me well-equipped to tackle complex challenges in the evolving tech landscape.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;