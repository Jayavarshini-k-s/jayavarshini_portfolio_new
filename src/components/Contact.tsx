import React, { useState } from 'react';
import { Mail, Phone, MapPin, Github, Linkedin, MessageCircle } from 'lucide-react';

const Contact: React.FC = () => {
  const contactInfo = [
    {
      icon: <Mail size={20} />,
      title: 'Email',
      value: 'jayavarshiniks1@gmail.com',
      link: 'mailto:jayavarshiniks1@gmail.com',
    },
    {
      icon: <Phone size={20} />,
      title: 'Phone',
      value: '+91 7904961711',
      link: 'tel:+917904961711',
    },
    {
      icon: <MapPin size={20} />,
      title: 'Location',
      value: 'Chennai, Tamil Nadu, India',
      link: '#',
    },
  ];

  const socialLinks = [
    {
      icon: <Github size={20} />,
      name: 'GitHub',
      link: 'https://github.com/Jayavarshini-k-s',
      color: 'hover:text-gray-400',
    },
    {
      icon: <Linkedin size={20} />,
      name: 'LinkedIn',
      link: 'https://www.linkedin.com/in/jayavarshini-k-s/',
      color: 'hover:text-blue-400',
    },
    {
      icon: <MessageCircle size={20} />,
      name: 'Discord',
      link: 'https://discord.com/users/jayavarshini',
      color: 'hover:text-indigo-400',
    },
  ];

  return (
    <section id="contact" className="py-20 bg-transparent">
      <div className="container mx-auto px-4">
        <div className="reveal text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-black mb-4 tracking-tight">
            Get In <span className="text-outline">Touch</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Ready to collaborate on quantum computing, cybersecurity, or VR projects? Let's connect!
          </p>
        </div>

        <div className="max-w-6xl mx-auto grid lg:grid-cols-5 gap-12">
          {/* Contact Information */}
          <div className="lg:col-span-5 max-w-4xl mx-auto space-y-8">
            <div className="reveal delay-100 bg-white/5 backdrop-blur-md rounded-2xl p-8 border border-white/10 shadow-xl">
              <h3 className="text-2xl font-bold text-white mb-6">Contact Information</h3>
              <div className="space-y-6">
                {contactInfo.map((info, index) => (
                  <a
                    key={index}
                    href={info.link}
                    className="flex items-center gap-4 p-4 bg-gray-700/50 rounded-xl hover:bg-gray-700 transition-all duration-300 group"
                  >
                    <div className="p-3 bg-gradient-to-r from-cyan-400 to-purple-500 rounded-lg group-hover:scale-110 transition-transform">
                      {info.icon}
                    </div>
                    <div>
                      <p className="text-gray-400 text-sm">{info.title}</p>
                      <p className="text-white font-medium">{info.value}</p>
                    </div>
                  </a>
                ))}
              </div>
            </div>

            {/* Social Links */}
            <div className="reveal delay-200 bg-white/5 backdrop-blur-md rounded-2xl p-8 border border-white/10 shadow-xl">
              <h3 className="text-2xl font-bold text-white mb-6">Connect With Me</h3>
              <div className="flex gap-4">
                {socialLinks.map((social, index) => (
                  <a
                    key={index}
                    href={social.link}
                    className={`flex items-center justify-center w-12 h-12 bg-gray-700/50 hover:bg-gray-700 rounded-xl transition-all duration-300 transform hover:scale-110 ${social.color}`}
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </div>

            {/* Availability */}
            <div className="reveal delay-300 bg-gradient-to-r from-cyan-500/10 to-purple-500/10 backdrop-blur-md rounded-2xl p-8 border border-cyan-400/20 shadow-xl">
              <h3 className="text-xl font-bold text-cyan-400 mb-4">Available For</h3>
              <div className="space-y-3">
                {[
                  'Quantum Computing Research',
                  'Cybersecurity Consulting',
                  'VR Development Projects',
                  'Technical Collaborations',
                  'Speaking Engagements',
                ].map((item, index) => (
                  <div key={index} className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-gradient-to-r from-cyan-400 to-purple-500 rounded-full" />
                    <span className="text-gray-300">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;