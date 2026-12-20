import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown } from 'lucide-react';
import heroSpaceHd from '../assets/images/hero_space_hd_1797756225757.jpg';

interface HeroProps {
  onOpenPortfolio: () => void;
}

const marqueeItems = [
  'Quantum Computing',
  'Cybersecurity',
  'Cryptanalysis',
  'Virtual Reality',
  'Full-Stack Engineering',
  'Blockchain',
  'Ethical Hacking',
  'Machine Learning',
];

const Hero: React.FC<HeroProps> = ({ onOpenPortfolio }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const [isPortalHovered, setIsPortalHovered] = useState(false);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  // Smooth scroll-linked depth retreat when leaving the Hero portal
  const stageScale = useTransform(scrollYProgress, [0, 1], [1, 1.04]);
  const stageY = useTransform(scrollYProgress, [0, 1], ['0%', '8%']);
  const stageOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.22]);

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative z-10 w-full min-h-[100svh] flex flex-col justify-between overflow-hidden bg-[#0b0618] pt-20 sm:pt-24"
    >
      {/* Subtle cosmic ambient glow filling space around the framed HD thumbnail */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 72% 52% at 50% 48%, rgba(56, 189, 248, 0.16), rgba(107, 33, 168, 0.24) 45%, #0b0618 82%), linear-gradient(180deg, #12062a 0%, #0b0618 65%, #0b0618 100%)',
        }}
      />

      {/* Centered, rounded-corner HD hero thumbnail card with glowing orbiting transition border */}
      <motion.div
        style={{ scale: stageScale, y: stageY, opacity: stageOpacity }}
        className="relative flex-1 flex flex-col items-center justify-center px-4 sm:px-6 lg:px-8 pb-6 sm:pb-8 will-change-transform"
      >
        <div
          className="relative w-full max-w-[min(92vw,1180px,calc((100svh-11.5rem)*1.7778))]"
        >
          {/* Outer soft multi-hue neon halo behind the rounded frame */}
          <div
            aria-hidden="true"
            className={`hero-halo-glow absolute -inset-3 sm:-inset-4 rounded-[34px] sm:rounded-[42px] pointer-events-none blur-2xl transition-opacity duration-500 ${
              isPortalHovered ? 'opacity-95' : 'opacity-65'
            }`}
            style={{
              background:
                'linear-gradient(125deg, rgba(56, 189, 248, 0.52) 0%, rgba(52, 211, 153, 0.36) 28%, rgba(192, 132, 252, 0.48) 65%, rgba(244, 114, 182, 0.46) 100%)',
            }}
          />

          {/* Orbiting conic-gradient glowing transition border */}
          <div
            className={`relative p-[2.5px] sm:p-[3.5px] rounded-[24px] sm:rounded-[32px] overflow-hidden shadow-[0_24px_80px_-12px_rgba(8,4,20,0.9),0_0_38px_-6px_rgba(56,189,248,0.42)] transition-shadow duration-500 ${
              isPortalHovered
                ? 'shadow-[0_28px_90px_-10px_rgba(8,4,20,0.95),0_0_56px_-2px_rgba(52,211,153,0.62)]'
                : ''
            }`}
          >
            <div
              aria-hidden="true"
              className={`hero-border-conic pointer-events-none ${
                isPortalHovered ? 'hero-border-conic-fast' : ''
              }`}
            />

            {/* Crisp HD rounded viewport window */}
            <div className="relative w-full aspect-[16/9] rounded-[21.5px] sm:rounded-[28.5px] overflow-hidden bg-[#0e0622] ring-1 ring-inset ring-white/15">
              {/* Ultra-sharp HD recreated template artwork */}
              <img
                src={heroSpaceHd}
                alt="Cosmic welcome banner: Hello Fellow Galaxy Member, A Message From Earth, I Am Jay, featuring an astronaut sitting on Earth above Click To Open"
                decoding="sync"
                className="w-full h-full object-cover object-center select-none pointer-events-none contrast-[1.03] saturate-[1.04]"
              />

              {/* Subtle glossy top edge rim sheen & inner vignette */}
              <div
                aria-hidden="true"
                className="absolute inset-0 pointer-events-none rounded-[21.5px] sm:rounded-[28.5px]"
                style={{
                  background:
                    'linear-gradient(180deg, rgba(255,255,255,0.08) 0%, transparent 18%, transparent 86%, rgba(11,6,24,0.34) 100%)',
                  boxShadow: 'inset 0 0 36px 4px rgba(11, 6, 24, 0.35)',
                }}
              />

              {/* Animated shooting stars echoing the template's diagonal meteors */}
              <span
                aria-hidden="true"
                className="hero-meteor w-28 sm:w-44"
                style={{ top: '12%', left: '34%', animationDelay: '0.6s', animationDuration: '5.2s' }}
              />
              <span
                aria-hidden="true"
                className="hero-meteor w-20 sm:w-36"
                style={{ top: '20%', left: '92%', animationDelay: '2.9s', animationDuration: '6.1s' }}
              />
              <span
                aria-hidden="true"
                className="hero-meteor w-16 sm:w-28"
                style={{ top: '6%', left: '72%', animationDelay: '4.4s', animationDuration: '5.6s' }}
              />

              {/* Glowing Earth horizon pulse responding to hover over CLICK TO OPEN */}
              <div
                aria-hidden="true"
                className={`absolute left-[18%] right-[18%] bottom-[-6%] h-[42%] rounded-[50%] pointer-events-none transition-all duration-500 ease-out ${
                  isPortalHovered ? 'opacity-100 scale-105' : 'opacity-40 scale-100'
                }`}
                style={{
                  background:
                    'radial-gradient(ellipse at 50% 45%, rgba(56, 189, 248, 0.32), rgba(52, 211, 153, 0.16) 45%, transparent 72%)',
                }}
              />

              {/* Subtle astronaut beacon pulse right behind the astronaut on Earth */}
              <motion.span
                aria-hidden="true"
                animate={{ opacity: [0.35, 0.78, 0.35], scale: [0.95, 1.08, 0.95] }}
                transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute left-[47.5%] top-[49.5%] w-[6%] h-[11%] rounded-full pointer-events-none"
                style={{
                  background: 'radial-gradient(circle, rgba(125, 211, 252, 0.42), transparent 70%)',
                }}
              />

              {/* Live interactive viewfinder hit target aligned directly over "CLICK TO OPEN" */}
              <button
                type="button"
                onClick={onOpenPortfolio}
                onMouseEnter={() => setIsPortalHovered(true)}
                onMouseLeave={() => setIsPortalHovered(false)}
                onFocus={() => setIsPortalHovered(true)}
                onBlur={() => setIsPortalHovered(false)}
                aria-label="Open Jayavarshini K.S. portfolio"
                className="group absolute left-[41.2%] top-[71.5%] w-[17.6%] h-[23%] rounded-lg bg-transparent focus-visible:outline-none z-20 flex items-center justify-center"
              >
                <span
                  aria-hidden="true"
                  className={`absolute inset-0 rounded-md transition-all duration-300 ease-out ${
                    isPortalHovered
                      ? 'opacity-100 scale-105 bg-sky-400/12 shadow-[0_0_32px_rgba(56,189,248,0.5)]'
                      : 'opacity-80 animate-bracket-breathe'
                  }`}
                >
                  <span className="absolute -top-0.5 -left-0.5 w-3.5 h-3.5 sm:w-5 sm:h-5 border-t-2 border-l-2 border-sky-200/90 group-hover:border-emerald-300 group-focus-visible:border-emerald-300 transition-colors" />
                  <span className="absolute -top-0.5 -right-0.5 w-3.5 h-3.5 sm:w-5 sm:h-5 border-t-2 border-r-2 border-purple-200/80 group-hover:border-sky-300 group-focus-visible:border-sky-300 transition-colors" />
                  <span className="absolute -bottom-0.5 -left-0.5 w-3.5 h-3.5 sm:w-5 sm:h-5 border-b-2 border-l-2 border-purple-200/80 group-hover:border-sky-300 group-focus-visible:border-sky-300 transition-colors" />
                  <span className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 sm:w-5 sm:h-5 border-b-2 border-r-2 border-sky-200/90 group-hover:border-emerald-300 group-focus-visible:border-emerald-300 transition-colors" />
                </span>
              </button>
            </div>
          </div>

          {/* Sleek corner light dots echoing a futuristic portal viewport */}
          <span
            aria-hidden="true"
            className="hidden sm:block absolute -top-1.5 left-10 w-16 h-[2px] rounded-full bg-gradient-to-r from-transparent via-sky-300/90 to-transparent"
          />
          <span
            aria-hidden="true"
            className="hidden sm:block absolute -bottom-1.5 right-10 w-16 h-[2px] rounded-full bg-gradient-to-r from-transparent via-emerald-300/90 to-transparent"
          />
        </div>

        {/* Mobile-friendly accessible launch control below artwork on compact viewports */}
        <div className="sm:hidden relative z-20 flex flex-col items-center gap-3 pt-6 text-center">
          <button
            type="button"
            onClick={onOpenPortfolio}
            className="inline-flex items-center gap-2 px-6 py-3 font-display text-sm font-semibold tracking-wider uppercase text-white bg-sky-500/20 border border-sky-300/60 hover:bg-sky-500/30 rounded-xl transition-colors whitespace-nowrap"
          >
            <span>Open Portfolio</span>
            <ArrowDown size={16} />
          </button>
        </div>
      </motion.div>

      {/* Elegant animated domain marquee divider below the hero portal */}
      <div className="relative z-20 w-full border-y border-purple-300/15 bg-[#0d0720]/80 backdrop-blur-md py-3.5 overflow-hidden">
        <div className="animate-marquee-drift flex items-center gap-8 text-xs font-mono tracking-[0.18em] uppercase text-slate-300/80 whitespace-nowrap">
          {[...marqueeItems, ...marqueeItems].map((item, idx) => (
            <span key={idx} className="inline-flex items-center gap-8 shrink-0">
              <span className={idx % 2 === 0 ? 'text-sky-200/90' : 'text-purple-200/90'}>
                {item}
              </span>
              <span aria-hidden="true" className="text-purple-400/50">
                /
              </span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;