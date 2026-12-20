import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';

interface SpaceshipTransitionProps {
  active: boolean;
}

const WARP_STREAKS = Array.from({ length: 16 }, (_, i) => ({
  id: i,
  offset: -36 + i * 5.2,
  length: 110 + (i % 4) * 85,
  delay: (i % 5) * 0.045,
  thickness: i % 3 === 0 ? 2 : 1,
  color: i % 3 === 0 ? '#34d399' : i % 3 === 1 ? '#38bdf8' : '#fbbf24',
}));

const PLASMA_ORBS = Array.from({ length: 14 }, (_, i) => ({
  id: i,
  dx: -70 - (i % 5) * 38,
  dy: (i % 2 === 0 ? 1 : -1) * (10 + (i % 4) * 14),
  size: 3 + (i % 3) * 2.2,
  delay: i * 0.04,
  color: i % 3 === 0 ? '#6ee7b7' : i % 3 === 1 ? '#7dd3fc' : '#fcd34d',
}));

const RIM_LIGHTS = [
  { cx: 52, cy: 84, color: '#fbbf24' },
  { cx: 78, cy: 90, color: '#34d399' },
  { cx: 108, cy: 94, color: '#7dd3fc' },
  { cx: 140, cy: 95, color: '#f472b6' },
  { cx: 172, cy: 94, color: '#34d399' },
  { cx: 202, cy: 90, color: '#7dd3fc' },
  { cx: 228, cy: 84, color: '#fbbf24' },
];

const SpaceshipTransition: React.FC<SpaceshipTransitionProps> = ({ active }) => {
  return (
    <AnimatePresence>
      {active && (
        <motion.div
          key="ufo-spaceship-flyby-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16, ease: 'easeOut' }}
          aria-hidden="true"
          className="fixed inset-0 z-[130] pointer-events-none overflow-hidden"
        >
          {/*
            Diagonal space curtain covering the viewport initially and peeling away
            from bottom-left -> top-right right behind the flying saucer UFO,
            gradually revealing the live #about section underneath.
          */}
          <motion.div
            initial={{ x: '0%', y: '0%' }}
            animate={{ x: '115%', y: '-115%' }}
            transition={{
              duration: 1.36,
              delay: 0.12,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="absolute -inset-[65%] rotate-[-30deg]"
            style={{
              background:
                'linear-gradient(180deg, #0b0618 0%, #12082b 52%, #0c2238 82%, rgba(52, 211, 153, 0.52) 96%, rgba(125, 211, 252, 0.88) 100%)',
              boxShadow: '0 24px 120px 28px rgba(52, 211, 153, 0.52)',
            }}
          >
            <div
              className="absolute inset-0 opacity-55"
              style={{
                backgroundImage:
                  'radial-gradient(1.5px 1.5px at 14% 28%, #e0f2fe 99%, transparent), radial-gradient(2px 2px at 32% 62%, #6ee7b7 99%, transparent), radial-gradient(1.5px 1.5px at 56% 18%, #7dd3fc 99%, transparent), radial-gradient(2px 2px at 78% 72%, #fde68a 99%, transparent), radial-gradient(2px 2px at 88% 40%, #c084fc 99%, transparent), radial-gradient(1.5px 1.5px at 42% 84%, #34d399 99%, transparent)',
              }}
            />
          </motion.div>

          {/* Diagonal anti-gravity emerald & cyan plasma wake sweeping across the viewport */}
          <motion.div
            initial={{ opacity: 0, scaleX: 0.1, x: '-22vw', y: '26vh' }}
            animate={{
              opacity: [0, 0.92, 0.68, 0],
              scaleX: [0.1, 1.35, 1.65, 1.85],
              x: ['-22vw', '0vw', '14vw', '30vw'],
              y: ['26vh', '0vh', '-12vh', '-26vh'],
            }}
            transition={{ duration: 1.38, ease: [0.16, 1, 0.3, 1] }}
            className="absolute left-1/2 top-1/2 w-[180vw] h-20 -ml-[90vw] -mt-10 origin-center rotate-[-30deg]"
            style={{
              background:
                'linear-gradient(90deg, transparent 0%, rgba(251,191,36,0.28) 20%, rgba(52,211,153,0.82) 52%, rgba(125,211,252,0.92) 76%, transparent 100%)',
              filter: 'blur(12px)',
            }}
          />

          {/* Warp speed streaks rushing parallel to the saucer trajectory */}
          <div className="absolute inset-0 flex items-center justify-center rotate-[-30deg]">
            {WARP_STREAKS.map((streak) => (
              <motion.span
                key={streak.id}
                initial={{ x: '-90vw', opacity: 0, scaleX: 0.35 }}
                animate={{
                  x: ['-90vw', '8vw', '98vw'],
                  opacity: [0, 0.88, 0],
                  scaleX: [0.35, 1.25, 0.78],
                }}
                transition={{
                  duration: 0.95,
                  delay: 0.06 + streak.delay,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="absolute rounded-full"
                style={{
                  top: `calc(50% + ${streak.offset}vh)`,
                  width: `${streak.length}px`,
                  height: `${streak.thickness}px`,
                  background: `linear-gradient(90deg, transparent, ${streak.color}, #ffffff)`,
                  boxShadow: `0 0 12px ${streak.color}`,
                }}
              />
            ))}
          </div>

          {/* HD Flying Saucer UFO Spaceship gliding bottom-left -> top-right */}
          <motion.div
            initial={{
              x: '-24vw',
              y: '108vh',
              scale: 0.68,
              rotate: -18,
              opacity: 0.95,
            }}
            animate={{
              x: ['-24vw', '40vw', '118vw'],
              y: ['108vh', '46vh', '-22vh'],
              scale: [0.68, 1.22, 0.82],
              rotate: [-18, -11, -20],
              opacity: [0.95, 1, 0.95],
            }}
            transition={{
              duration: 1.38,
              ease: [0.26, 0.08, 0.34, 1],
            }}
            className="fixed left-0 top-0 z-20 will-change-transform"
          >
            <div className="relative flex items-center -translate-x-1/2 -translate-y-1/2">
              {/* Glowing anti-gravity plasma trail orbs behind the saucer */}
              {PLASMA_ORBS.map((orb) => (
                <motion.span
                  key={orb.id}
                  initial={{ x: 0, y: 12, opacity: 0.95, scale: 1 }}
                  animate={{
                    x: orb.dx * 2.5,
                    y: 26 + orb.dy,
                    opacity: 0,
                    scale: 0.18,
                  }}
                  transition={{
                    duration: 0.58,
                    delay: orb.delay,
                    repeat: 2,
                    ease: 'easeOut',
                  }}
                  className="absolute rounded-full"
                  style={{
                    left: '115px',
                    width: `${orb.size}px`,
                    height: `${orb.size}px`,
                    backgroundColor: orb.color,
                    boxShadow: `0 0 12px ${orb.color}`,
                  }}
                />
              ))}

              {/* Shimmering emerald-cyan energy tail ribbon */}
              <motion.div
                animate={{ scaleX: [0.85, 1.22, 0.92], opacity: [0.78, 1, 0.82] }}
                transition={{ duration: 0.18, repeat: Infinity, repeatType: 'mirror' }}
                className="w-64 md:w-[22rem] h-14 -mr-36 mt-6 rounded-full origin-right"
                style={{
                  background:
                    'linear-gradient(90deg, transparent 0%, rgba(52,211,153,0.18) 25%, rgba(56,189,248,0.62) 60%, rgba(251,191,36,0.72) 86%, rgba(255,255,255,0.92) 100%)',
                  filter: 'blur(9px)',
                }}
              />

              {/* Crisp Multi-Layer HD Flying Saucer UFO SVG */}
              <div className="relative z-10">
                {/* Pulsing bottom anti-gravity tractor beam cone */}
                <motion.div
                  animate={{ opacity: [0.35, 0.72, 0.42], scaleY: [0.92, 1.12, 0.95] }}
                  transition={{ duration: 0.24, repeat: Infinity, repeatType: 'mirror' }}
                  className="absolute left-1/2 top-[62%] -translate-x-1/2 w-36 md:w-48 h-24 md:h-32 origin-top pointer-events-none"
                  style={{
                    background:
                      'linear-gradient(180deg, rgba(251,191,36,0.75) 0%, rgba(52,211,153,0.48) 38%, rgba(56,189,248,0.18) 72%, transparent 100%)',
                    clipPath: 'polygon(30% 0%, 70% 0%, 100% 100%, 0% 100%)',
                    filter: 'blur(5px)',
                  }}
                />

                <svg
                  width="280"
                  height="168"
                  viewBox="0 0 280 168"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="relative w-52 md:w-72 h-auto drop-shadow-[0_0_32px_rgba(52,211,153,0.72)]"
                >
                  <defs>
                    <linearGradient id="ufo-dome-glass" x1="100" y1="22" x2="178" y2="76" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#a7f3d0" stopOpacity="0.88" />
                      <stop offset="35%" stopColor="#38bdf8" stopOpacity="0.62" />
                      <stop offset="100%" stopColor="#0f172a" stopOpacity="0.86" />
                    </linearGradient>
                    <linearGradient id="ufo-hull-upper" x1="20" y1="54" x2="260" y2="96" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#1e3a5f" />
                      <stop offset="28%" stopColor="#60a5fa" />
                      <stop offset="52%" stopColor="#e2e8f0" />
                      <stop offset="76%" stopColor="#38bdf8" />
                      <stop offset="100%" stopColor="#1e1b4b" />
                    </linearGradient>
                    <linearGradient id="ufo-hull-under" x1="30" y1="84" x2="250" y2="128" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#0f172a" />
                      <stop offset="35%" stopColor="#0e7490" />
                      <stop offset="52%" stopColor="#f59e0b" />
                      <stop offset="70%" stopColor="#0e7490" />
                      <stop offset="100%" stopColor="#0f172a" />
                    </linearGradient>
                    <radialGradient id="ufo-core-glow" cx="50%" cy="50%" r="50%">
                      <stop offset="0%" stopColor="#fef9c3" />
                      <stop offset="38%" stopColor="#fbbf24" />
                      <stop offset="72%" stopColor="#34d399" stopOpacity="0.72" />
                      <stop offset="100%" stopColor="#34d399" stopOpacity="0" />
                    </radialGradient>
                    <radialGradient id="ufo-energy-aura" cx="50%" cy="50%" r="50%">
                      <stop offset="0%" stopColor="#34d399" stopOpacity="0.52" />
                      <stop offset="65%" stopColor="#38bdf8" stopOpacity="0.22" />
                      <stop offset="100%" stopColor="#38bdf8" stopOpacity="0" />
                    </radialGradient>
                  </defs>

                  {/* Emerald-cyan outer plasma halo */}
                  <ellipse cx="140" cy="96" rx="134" ry="42" fill="url(#ufo-energy-aura)" />

                  {/* Rear stabilizer plasma rings */}
                  <ellipse
                    cx="140"
                    cy="94"
                    rx="124"
                    ry="24"
                    stroke="#34d399"
                    strokeOpacity="0.82"
                    strokeWidth="2.4"
                    strokeDasharray="18 8 6 8"
                  />

                  {/* Bottom thruster core dome */}
                  <ellipse cx="140" cy="118" rx="44" ry="18" fill="url(#ufo-core-glow)" />
                  <ellipse cx="140" cy="114" rx="28" ry="9" fill="#fef08a" stroke="#f59e0b" strokeWidth="1.5" />
                  <ellipse cx="140" cy="119" rx="18" ry="5.5" fill="#ffffff" />

                  {/* Metallic saucer underside */}
                  <path
                    d="M28 88 Q74 126 140 124 Q206 126 252 88 Z"
                    fill="url(#ufo-hull-under)"
                    stroke="#34d399"
                    strokeOpacity="0.72"
                    strokeWidth="1.4"
                  />

                  {/* Panel radial ribs on underside */}
                  <path
                    d="M66 98 L112 115 M96 102 L126 116 M184 102 L154 116 M214 98 L168 115"
                    stroke="#7dd3fc"
                    strokeOpacity="0.45"
                    strokeWidth="1.2"
                    strokeLinecap="round"
                  />

                  {/* Wide main saucer upper disc */}
                  <ellipse
                    cx="140"
                    cy="84"
                    rx="116"
                    ry="26"
                    fill="url(#ufo-hull-upper)"
                    stroke="#a7f3d0"
                    strokeOpacity="0.9"
                    strokeWidth="1.8"
                  />

                  {/* Crisp brushed-metal seam groove */}
                  <ellipse
                    cx="140"
                    cy="82"
                    rx="96"
                    ry="19"
                    fill="none"
                    stroke="#0f172a"
                    strokeOpacity="0.42"
                    strokeWidth="1.4"
                  />

                  {/* Mid collar ring holding the dome */}
                  <ellipse
                    cx="140"
                    cy="70"
                    rx="54"
                    ry="14"
                    fill="#1e293b"
                    stroke="#7dd3fc"
                    strokeWidth="1.6"
                  />

                  {/* Tiny cute green alien pilot waving inside the cockpit dome */}
                  <g transform="translate(123, 39)">
                    {/* Pointed ears */}
                    <path d="M9 19 L1 14 L8 22 Z" fill="#86efac" />
                    <path d="M25 19 L33 14 L26 22 Z" fill="#86efac" />
                    {/* Waving arm */}
                    <path d="M25 26 Q32 22 33 15" stroke="#f8fafc" strokeWidth="3.2" strokeLinecap="round" />
                    <circle cx="33" cy="14" r="2.2" fill="#86efac" />
                    {/* Spacesuit shoulders */}
                    <path d="M7 33 Q17 24 27 33 Z" fill="#f8fafc" stroke="#fb923c" strokeWidth="1.4" />
                    {/* Head */}
                    <ellipse cx="17" cy="19" rx="9" ry="8" fill="#86efac" />
                    {/* Big glossy dark alien eyes */}
                    <ellipse cx="13.5" cy="19" rx="2.6" ry="3.2" fill="#0f172a" />
                    <ellipse cx="20.5" cy="19" rx="2.6" ry="3.2" fill="#0f172a" />
                    <circle cx="14.2" cy="17.8" r="0.9" fill="#ffffff" />
                    <circle cx="21.2" cy="17.8" r="0.9" fill="#ffffff" />
                    {/* Cute happy smile */}
                    <path d="M15 23.2 Q17 24.8 19 23.2" stroke="#166534" strokeWidth="1.1" strokeLinecap="round" fill="none" />
                  </g>

                  {/* Translucent glass dome canopy */}
                  <path
                    d="M90 71 C90 36 112 22 140 22 C168 22 190 36 190 71 Q140 82 90 71 Z"
                    fill="url(#ufo-dome-glass)"
                    stroke="#a7f3d0"
                    strokeOpacity="0.88"
                    strokeWidth="1.6"
                  />

                  {/* Glass dome specular highlight arcs */}
                  <path
                    d="M104 54 C108 36 122 29 138 28"
                    stroke="#ffffff"
                    strokeOpacity="0.72"
                    strokeWidth="2.8"
                    strokeLinecap="round"
                  />
                  <circle cx="164" cy="40" r="3" fill="#ffffff" fillOpacity="0.6" />

                  {/* Cute dome top antenna beacon */}
                  <line x1="140" y1="22" x2="140" y2="11" stroke="#cbd5e1" strokeWidth="2" strokeLinecap="round" />
                  <motion.circle
                    cx="140"
                    cy="9"
                    r="3.8"
                    fill="#34d399"
                    animate={{ opacity: [0.55, 1, 0.55] }}
                    transition={{ duration: 0.28, repeat: Infinity }}
                  />

                  {/* Perimeter saucer navigation lights */}
                  {RIM_LIGHTS.map((light, idx) => (
                    <g key={idx}>
                      <motion.circle
                        cx={light.cx}
                        cy={light.cy}
                        r="5.5"
                        fill={light.color}
                        fillOpacity="0.32"
                        animate={{ opacity: [0.25, 0.95, 0.25] }}
                        transition={{
                          duration: 0.34,
                          delay: idx * 0.05,
                          repeat: Infinity,
                        }}
                      />
                      <circle cx={light.cx} cy={light.cy} r="2.7" fill="#ffffff" />
                      <circle cx={light.cx} cy={light.cy} r="1.8" fill={light.color} />
                    </g>
                  ))}
                </svg>
              </div>
            </div>
          </motion.div>

          {/* Subtle emerald-cyan warp flash at exit corner */}
          <motion.div
            initial={{ opacity: 0, scale: 0.25 }}
            animate={{ opacity: [0, 0.55, 0], scale: [0.25, 1.55, 2.25] }}
            transition={{ duration: 0.78, delay: 0.68, ease: [0.16, 1, 0.3, 1] }}
            className="absolute right-[-6vw] top-[-10vh] w-[44vw] h-[44vw] rounded-full"
            style={{
              background:
                'radial-gradient(circle, rgba(255,255,255,0.48), rgba(52,211,153,0.34) 36%, rgba(56,189,248,0.18) 64%, transparent 78%)',
            }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default SpaceshipTransition;
