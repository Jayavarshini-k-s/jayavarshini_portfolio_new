import React from 'react';
import { GraduationCap, User, Target } from 'lucide-react';

const About: React.FC = () => {
  return (
    <section id="about" className="py-20 bg-transparent">
      <div className="container mx-auto px-4">
        <div className="reveal text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-black mb-4 tracking-tight">
            <span className="text-outline">About</span> Me
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            A passionate Computer Science student exploring the frontiers of quantum computing and cybersecurity
          </p>
        </div>

        <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
          {/* Profile Content */}
          <div className="space-y-8">
            <div className="reveal bg-white/5 backdrop-blur-md rounded-2xl p-8 border border-white/10 hover:border-cyan-400/50 transition-all duration-300 shadow-xl">
              <div className="flex items-center gap-4 mb-6">
                <div className="p-3 bg-gradient-to-r from-cyan-400 to-purple-500 rounded-xl">
                  <User size={24} className="text-white" />
                </div>
                <h3 className="text-2xl font-bold text-white">Personal Bio</h3>
              </div>
              <p className="text-gray-300 leading-relaxed">
                I am a critical thinker and problem solver who remains calm and composed under pressure. 
                My creative approach to challenges, combined with adaptability and unwavering commitment 
                to high-quality work, drives me to explore cutting-edge technologies like quantum computing, 
                cybersecurity, and immersive virtual reality experiences.
              </p>
            </div>

            <div className="reveal delay-100 bg-white/5 backdrop-blur-md rounded-2xl p-8 border border-white/10 hover:border-cyan-400/50 transition-all duration-300 shadow-xl">
              <div className="flex items-center gap-4 mb-6">
                <div className="p-3 bg-gradient-to-r from-cyan-400 to-purple-500 rounded-xl">
                  <GraduationCap size={24} className="text-white" />
                </div>
                <h3 className="text-2xl font-bold text-white">Education</h3>
              </div>
              <div className="space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <h4 className="text-xl font-semibold text-cyan-400">B.E. Computer Science and Engineering</h4>
                    <p className="text-gray-400">Sri Sivasubramaniya Nadar College of Engineering</p>
                    <p className="text-purple-400 font-medium mt-1">CGPA: 8.274/10</p>
                  </div>
                  <div className="text-purple-400 font-medium">
                     2027
                  </div>
                </div>
                 <div className="mt-8">
                  <h5 className="text-lg font-semibold text-cyan-400 mb-3">Highlights</h5>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="flex items-center gap-2 p-3 bg-gray-700/30 rounded-lg border border-gray-600">
                      <div className="w-2 h-2 bg-gradient-to-r from-cyan-400 to-purple-500 rounded-full"></div>
                      <span className="text-gray-300 text-sm">Active participation in technical symposiums and coding competitions</span>
                    </div>
                    <div className="flex items-center gap-2 p-3 bg-gray-700/30 rounded-lg border border-gray-600">
                      <div className="w-2 h-2 bg-gradient-to-r from-cyan-400 to-purple-500 rounded-full"></div>
                      <span className="text-gray-300 text-sm">Top 10% in Data Structures</span>
                    </div>
                    <div className="flex items-center gap-2 p-3 bg-gray-700/30 rounded-lg border border-gray-600">
                      <div className="w-2 h-2 bg-gradient-to-r from-cyan-400 to-purple-500 rounded-full"></div>
                      <span className="text-gray-300 text-sm">Excellence in Quantum Computing</span>
                    </div>
                    <div className="flex items-center gap-2 p-3 bg-gray-700/30 rounded-lg border border-gray-600">
                      <div className="w-2 h-2 bg-gradient-to-r from-cyan-400 to-purple-500 rounded-full"></div>
                      <span className="text-gray-300 text-sm">Research Paper Publications</span>
                    </div>
                  </div>
                </div>
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between border-t border-gray-600 pt-4">
                  <div>
                    <h4 className="text-xl font-semibold text-cyan-400">12th Grade - Science Stream</h4>
                    <p className="text-gray-400">Mount Saint Joseph Matriculation Higher Secondary School</p>
                    <p className="text-gray-400 text-sm">Tiruvannamalai, Tamil Nadu</p>
                    <p className="text-purple-400 font-medium mt-1">Grade: 92.5%</p>
                    <p className="text-gray-500 text-sm mt-1">Subjects: Mathematics, Physics, Chemistry, Biology</p>
                  </div>
                  <div className="text-purple-400 font-medium">
                    2023
                  </div>
                </div>
                
                <div className="mt-6">
                  <h5 className="text-lg font-semibold text-cyan-400 mb-3">Highlights</h5>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="flex items-center gap-2 p-3 bg-gray-700/30 rounded-lg border border-gray-600">
                      <div className="w-2 h-2 bg-gradient-to-r from-cyan-400 to-purple-500 rounded-full"></div>
                      <span className="text-gray-300 text-sm">Consistent academic excellence across all subjects</span>
                    </div>
                    <div className="flex items-center gap-2 p-3 bg-gray-700/30 rounded-lg border border-gray-600">
                      <div className="w-2 h-2 bg-gradient-to-r from-cyan-400 to-purple-500 rounded-full"></div>
                      <span className="text-gray-300 text-sm">Strong foundation in Mathematics and Sciences</span>
                    </div>
                    <div className="flex items-center gap-2 p-3 bg-gray-700/30 rounded-lg border border-gray-600">
                      <div className="w-2 h-2 bg-gradient-to-r from-cyan-400 to-purple-500 rounded-full"></div>
                      <span className="text-gray-300 text-sm">Active participation in science exhibitions</span>
                    </div>
                    <div className="flex items-center gap-2 p-3 bg-gray-700/30 rounded-lg border border-gray-600">
                      <div className="w-2 h-2 bg-gradient-to-r from-cyan-400 to-purple-500 rounded-full"></div>
                      <span className="text-gray-300 text-sm">Leadership roles in academic committees</span>
                    </div>
                  </div>
                </div>
                
               
              </div>
            </div>
          </div>

          {/* Key Attributes */}
          <div className="space-y-6">
            <div className="reveal delay-200 bg-white/5 backdrop-blur-md rounded-2xl p-8 border border-white/10 hover:border-cyan-400/50 transition-all duration-300 shadow-xl">
              <div className="flex items-center gap-4 mb-6">
                <div className="p-3 bg-gradient-to-r from-cyan-400 to-purple-500 rounded-xl">
                  <Target size={24} className="text-white" />
                </div>
                <h3 className="text-2xl font-bold text-white">Key Attributes</h3>
              </div>
              <div className="grid grid-cols-2 gap-4">
                {[
                  'Critical Thinker',
                  'Problem Solver',
                  'Calm & Composed',
                  'Creative',
                  'Adaptable',
                  'Quality-Focused'
                ].map((attribute, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-2 p-3 bg-gray-700/50 rounded-lg border border-gray-600 hover:border-cyan-400/50 transition-all duration-300"
                  >
                    <div className="w-2 h-2 bg-gradient-to-r from-cyan-400 to-purple-500 rounded-full"></div>
                    <span className="text-gray-300">{attribute}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="reveal delay-300 bg-gradient-to-r from-cyan-500/10 to-purple-500/10 backdrop-blur-md rounded-2xl p-8 border border-cyan-400/20 shadow-xl">
              <h4 className="text-xl font-bold text-cyan-400 mb-4">Technical Interests</h4>
              <div className="flex flex-wrap gap-2">
                {[
                  'Quantum Computing',
                  'Cryptoanalysis',
                  'Cybersecurity',
                  'Virtual Reality',
                  'Blockchain',
                  'Ethical Hacking'
                ].map((interest, index) => (
                  <span
                    key={index}
                    className="px-3 py-1 bg-cyan-400/20 text-cyan-300 rounded-full text-sm border border-cyan-400/30 hover:bg-cyan-400/30 transition-all duration-300"
                  >
                    {interest}
                  </span>
                ))}
              </div>
            </div>

            <div className="reveal delay-300 bg-gradient-to-r from-purple-500/10 to-pink-500/10 backdrop-blur-md rounded-2xl p-8 border border-purple-400/20 shadow-xl">
              <h4 className="text-xl font-bold text-purple-400 mb-4">Volunteering &amp; Leadership</h4>
              <div className="space-y-4">
                <div>
                  <h5 className="font-semibold text-gray-200">Placement and Training Coordinator</h5>
                  <p className="text-sm text-gray-400">SSN CSE-2027 • Coordinated placement and training activities for students.</p>
                </div>
                <div>
                  <h5 className="font-semibold text-gray-200">Volunteer, National Service Scheme (NSS)</h5>
                  <p className="text-sm text-gray-400">SSN CSE-2027 • Completed 100+ hours of community service through NSS activities.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;