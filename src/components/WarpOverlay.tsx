import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';

interface WarpOverlayProps {
  active: boolean;
}

const WarpOverlay: React.FC<WarpOverlayProps> = ({ active }) => {
  return (
    <AnimatePresence>
      {active && (
        <motion.div
          key="warp-flash"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          aria-hidden="true"
          className="fixed inset-0 z-[110] pointer-events-none flex items-center justify-center overflow-hidden"
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(56,189,248,0.22),rgba(192,132,252,0.18)_40%,rgba(11,6,24,0.85)_85%)]" />
          <span className="absolute w-72 h-72 rounded-full border-2 border-sky-300/80 shadow-[0_0_60px_rgba(56,189,248,0.8)] animate-warp-pulse" />
          <span
            className="absolute w-52 h-52 rounded-full border border-purple-300/80 shadow-[0_0_45px_rgba(192,132,252,0.75)] animate-warp-pulse"
            style={{ animationDelay: '70ms' }}
          />
          <span
            className="absolute w-32 h-32 rounded-full border border-white/90 animate-warp-pulse"
            style={{ animationDelay: '120ms' }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default WarpOverlay;
