import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const SOFT_OVAL_MASK =
  'radial-gradient(ellipse 50% 50% at 50% 50%, #000 36%, rgba(0,0,0,0.72) 60%, rgba(0,0,0,0.22) 82%, transparent 98%)';

const SOFT_PORTRAIT_MASK =
  'radial-gradient(ellipse 50% 50% at 50% 50%, #000 34%, rgba(0,0,0,0.74) 58%, rgba(0,0,0,0.22) 82%, transparent 98%)';

/** Crisp HD-styled floating emerald/amber flying saucer cruiser */
const EmeraldSaucerSprite: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    width="176"
    height="104"
    viewBox="0 0 176 104"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`drop-shadow-[0_0_20px_rgba(52,211,153,0.65)] ${className}`}
  >
    <defs>
      <linearGradient id="bg-em-hull" x1="12" y1="36" x2="164" y2="62" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#1e3a5f" />
        <stop offset="35%" stopColor="#60a5fa" />
        <stop offset="52%" stopColor="#e2e8f0" />
        <stop offset="76%" stopColor="#34d399" />
        <stop offset="100%" stopColor="#0f172a" />
      </linearGradient>
      <linearGradient id="bg-em-under" x1="20" y1="54" x2="156" y2="80" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#0f172a" />
        <stop offset="35%" stopColor="#0e7490" />
        <stop offset="50%" stopColor="#f59e0b" />
        <stop offset="68%" stopColor="#0e7490" />
        <stop offset="100%" stopColor="#0f172a" />
      </linearGradient>
      <linearGradient id="bg-em-dome" x1="68" y1="16" x2="112" y2="48" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#a7f3d0" stopOpacity="0.88" />
        <stop offset="55%" stopColor="#38bdf8" stopOpacity="0.55" />
        <stop offset="100%" stopColor="#0f172a" stopOpacity="0.8" />
      </linearGradient>
      <radialGradient id="bg-em-beam" cx="50%" cy="0%" r="100%">
        <stop offset="0%" stopColor="#fde68a" stopOpacity="0.65" />
        <stop offset="45%" stopColor="#34d399" stopOpacity="0.3" />
        <stop offset="100%" stopColor="#34d399" stopOpacity="0" />
      </radialGradient>
    </defs>
    {/* Soft downward anti-gravity beam */}
    <polygon points="62,68 114,68 134,104 42,104" fill="url(#bg-em-beam)" />
    {/* Energy rim halo */}
    <ellipse cx="88" cy="54" rx="82" ry="18" stroke="#34d399" strokeOpacity="0.55" strokeWidth="1.5" strokeDasharray="10 6" />
    {/* Underside */}
    <path d="M22 55 Q52 79 88 78 Q124 79 154 55 Z" fill="url(#bg-em-under)" stroke="#34d399" strokeOpacity="0.7" strokeWidth="1" />
    {/* Glowing amber bottom core */}
    <ellipse cx="88" cy="72" rx="18" ry="5.5" fill="#fef08a" />
    {/* Main saucer upper body */}
    <ellipse cx="88" cy="51" rx="72" ry="16" fill="url(#bg-em-hull)" stroke="#a7f3d0" strokeOpacity="0.88" strokeWidth="1.3" />
    {/* Tiny waving green alien silhouette inside */}
    <g transform="translate(79, 28)">
      <path d="M4 11 L0 8 L4 13 Z" fill="#86efac" />
      <path d="M14 11 L18 8 L14 13 Z" fill="#86efac" />
      <ellipse cx="9" cy="11" rx="5" ry="4.6" fill="#86efac" />
      <circle cx="7" cy="11" r="1.4" fill="#0f172a" />
      <circle cx="11" cy="11" r="1.4" fill="#0f172a" />
    </g>
    {/* Glass dome */}
    <path d="M58 46 C58 24 72 15 88 15 C104 15 118 24 118 46 Q88 53 58 46 Z" fill="url(#bg-em-dome)" stroke="#a7f3d0" strokeOpacity="0.8" strokeWidth="1.2" />
    <path d="M67 35 C70 25 78 21 86 20" stroke="#ffffff" strokeOpacity="0.65" strokeWidth="1.8" strokeLinecap="round" />
    {/* Perimeter lights */}
    {[34, 52, 70, 88, 106, 124, 142].map((cx, i) => (
      <circle
        key={cx}
        cx={cx}
        cy={52 + (i === 3 ? 5 : i === 2 || i === 4 ? 4 : i === 1 || i === 5 ? 2 : 0)}
        r="2.2"
        fill={i % 3 === 0 ? '#fde68a' : i % 3 === 1 ? '#6ee7b7' : '#7dd3fc'}
      />
    ))}
  </svg>
);

/** Cute pink/coral domed UFO cruiser echoing cheerful-3d-alien-world.jpg */
const CoralAlienSaucerSprite: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    width="156"
    height="108"
    viewBox="0 0 156 108"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`drop-shadow-[0_0_20px_rgba(244,114,182,0.55)] ${className}`}
  >
    <defs>
      <linearGradient id="bg-co-body" x1="20" y1="30" x2="136" y2="82" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#fde6da" />
        <stop offset="55%" stopColor="#f9a8d4" />
        <stop offset="100%" stopColor="#fb7185" />
      </linearGradient>
      <linearGradient id="bg-co-rim" x1="12" y1="68" x2="144" y2="82" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#ea580c" />
        <stop offset="50%" stopColor="#fb923c" />
        <stop offset="100%" stopColor="#be123c" />
      </linearGradient>
      <radialGradient id="bg-co-glow" cx="50%" cy="0%" r="100%">
        <stop offset="0%" stopColor="#c084fc" stopOpacity="0.62" />
        <stop offset="100%" stopColor="#c084fc" stopOpacity="0" />
      </radialGradient>
    </defs>
    {/* Hover thruster glow */}
    <ellipse cx="78" cy="88" rx="34" ry="12" fill="url(#bg-co-glow)" />
    {/* Cute antennas */}
    <line x1="78" y1="26" x2="78" y2="9" stroke="#fda4af" strokeWidth="2.2" strokeLinecap="round" />
    <circle cx="78" cy="7" r="3" fill="#fde047" />
    <line x1="108" y1="34" x2="114" y2="18" stroke="#fda4af" strokeWidth="2" strokeLinecap="round" />
    <circle cx="115" cy="16" r="2.8" fill="#fb7185" />
    {/* Landing fin legs */}
    <path d="M46 78 L38 92 L54 80 Z" fill="#fb7185" />
    <path d="M110 78 L118 92 L102 80 Z" fill="#fb7185" />
    {/* Rounded domed coral fuselage */}
    <path d="M22 72 C24 38 48 22 78 22 C108 22 132 38 134 72 Z" fill="url(#bg-co-body)" stroke="#fff1f2" strokeOpacity="0.65" strokeWidth="1.2" />
    {/* Rounded saucer ring */}
    <ellipse cx="78" cy="73" rx="64" ry="10.5" fill="url(#bg-co-rim)" stroke="#fed7aa" strokeOpacity="0.7" strokeWidth="1.2" />
    {/* Big dark round cockpit window */}
    <ellipse cx="74" cy="51" rx="28" ry="17" fill="#0f172a" stroke="#f472b6" strokeWidth="2.6" />
    {/* Cute green alien waving inside window */}
    <g transform="translate(59, 41)">
      <path d="M8 10 L1 6 L7 13 Z" fill="#86efac" />
      <path d="M22 10 L29 6 L23 13 Z" fill="#86efac" />
      <path d="M22 18 Q28 14 28 9" stroke="#fff7ed" strokeWidth="2.6" strokeLinecap="round" />
      <circle cx="28" cy="8.5" r="1.9" fill="#86efac" />
      <ellipse cx="15" cy="11" rx="7.6" ry="6.8" fill="#a7f3d0" />
      <ellipse cx="12.2" cy="11" rx="2.1" ry="2.7" fill="#0f172a" />
      <ellipse cx="17.8" cy="11" rx="2.1" ry="2.7" fill="#0f172a" />
      <circle cx="12.8" cy="10" r="0.8" fill="#ffffff" />
      <circle cx="18.4" cy="10" r="0.8" fill="#ffffff" />
    </g>
    {/* Window star sparkle */}
    <path d="M90 42 L91.5 45.5 L95 47 L91.5 48.5 L90 52 L88.5 48.5 L85 47 L88.5 45.5 Z" fill="#fde047" />
  </svg>
);

const FloatingSpaceScene: React.FC = () => {
  const { scrollYProgress } = useScroll();

  // Gentle scroll-linked parallax drift across the HD space artworks
  const canyonY = useTransform(scrollYProgress, [0, 1], ['-6vh', '16vh']);
  const canyonRotate = useTransform(scrollYProgress, [0, 1], [-4, 4]);

  const ufoWorldY = useTransform(scrollYProgress, [0, 1], ['8vh', '-18vh']);
  const ufoWorldRotate = useTransform(scrollYProgress, [0, 1], [3, -3]);

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-[-1] overflow-hidden pointer-events-none select-none"
    >
      {/* 1. HD Portrait Space Canyon & Floating Astronaut Artwork (left flank) */}
      <motion.div
        style={{ y: canyonY, rotate: canyonRotate }}
        className="absolute top-[4vh] -left-[8vw] sm:-left-[5vw] w-[52vw] sm:w-[40vw] lg:w-[34vw] max-w-[460px] will-change-transform"
      >
        <div className="space-float-a relative aspect-[3/4]">
          <div
            className="w-full h-full overflow-hidden rounded-[44%]"
            style={{
              WebkitMaskImage: SOFT_PORTRAIT_MASK,
              maskImage: SOFT_PORTRAIT_MASK,
            }}
          >
            <img
              src="/assets/aistudio/view-animated-cartoon-planets_2ec916ad.jpg"
              alt=""
              loading="eager"
              decoding="async"
              className="w-full h-full object-cover object-center opacity-55 contrast-[1.06] saturate-[1.08]"
            />
          </div>
          <div
            className="absolute inset-0 -z-10 rounded-full opacity-35"
            style={{
              background:
                'radial-gradient(circle, rgba(56,189,248,0.45) 0%, rgba(251,146,60,0.22) 45%, transparent 72%)',
            }}
          />
        </div>
      </motion.div>

      {/* 2. HD Emerald-Amber UFO Flying Saucer Artwork (right flank) */}
      <motion.div
        style={{ y: ufoWorldY, rotate: ufoWorldRotate }}
        className="absolute top-[12vh] -right-[10vw] sm:-right-[6vw] w-[66vw] sm:w-[50vw] lg:w-[44vw] max-w-[640px] will-change-transform"
      >
        <div className="space-float-b relative aspect-[4/3]">
          <div
            className="w-full h-full overflow-hidden rounded-[42%]"
            style={{
              WebkitMaskImage: SOFT_OVAL_MASK,
              maskImage: SOFT_OVAL_MASK,
            }}
          >
            <img
              src="/assets/aistudio/galaxy-planets-digital-art_f4609ac9.jpg"
              alt=""
              loading="eager"
              decoding="async"
              className="w-full h-full object-cover object-center opacity-60 contrast-[1.06] saturate-[1.12]"
            />
          </div>
          <div
            className="absolute inset-0 -z-10 rounded-full opacity-40"
            style={{
              background:
                'radial-gradient(circle, rgba(52,211,153,0.48) 0%, rgba(251,191,36,0.22) 42%, transparent 72%)',
            }}
          />
        </div>
      </motion.div>

      {/* Animated Flying Spaceships cruising across the cosmos */}
      <div className="ufo-cruise-ltr absolute top-[18vh] left-0 opacity-80">
        <EmeraldSaucerSprite className="w-24 sm:w-32 md:w-36 h-auto" />
      </div>

      <div className="ufo-cruise-rtl absolute top-[62vh] right-0 opacity-80">
        <CoralAlienSaucerSprite className="w-20 sm:w-28 md:w-32 h-auto" />
      </div>

      <div className="ufo-cruise-diag absolute top-[78vh] right-0 opacity-55">
        <EmeraldSaucerSprite className="w-16 sm:w-20 h-auto" />
      </div>

      {/* Balanced central reading scrim so text & cards stay ultra crisp over HD space art */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 68% 72% at 50% 50%, rgba(11, 6, 24, 0.56) 0%, rgba(11, 6, 24, 0.28) 65%, rgba(11, 6, 24, 0.14) 100%)',
        }}
      />
    </div>
  );
};

export default FloatingSpaceScene;
