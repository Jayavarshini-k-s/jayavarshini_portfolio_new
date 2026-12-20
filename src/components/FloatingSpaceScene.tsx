import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const SOFT_OVAL_MASK =
  'radial-gradient(ellipse 50% 50% at 50% 50%, #000 36%, rgba(0,0,0,0.72) 60%, rgba(0,0,0,0.22) 82%, transparent 98%)';

const SOFT_PORTRAIT_MASK =
  'radial-gradient(ellipse 50% 50% at 50% 50%, #000 34%, rgba(0,0,0,0.74) 58%, rgba(0,0,0,0.22) 82%, transparent 98%)';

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
              src={`${import.meta.env.BASE_URL}assets/aistudio/view-animated-cartoon-planets_2ec916ad.jpg`}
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
              src={`${import.meta.env.BASE_URL}assets/aistudio/galaxy-planets-digital-art_f4609ac9.jpg`}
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
