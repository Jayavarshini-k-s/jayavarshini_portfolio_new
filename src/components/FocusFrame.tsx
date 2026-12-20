import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';

interface FocusFrameProps {
  children: React.ReactNode;
  className?: string;
  accent?: 'cyan' | 'violet' | 'rose';
  tilt?: boolean;
  delay?: number;
}

const accentStyles = {
  cyan: {
    spotlight: 'rgba(56, 189, 248, 0.14)',
    bracket: 'border-sky-300',
    glow: 'shadow-[0_0_10px_rgba(56,189,248,0.55)]',
  },
  violet: {
    spotlight: 'rgba(192, 132, 252, 0.16)',
    bracket: 'border-purple-300',
    glow: 'shadow-[0_0_10px_rgba(192,132,252,0.55)]',
  },
  rose: {
    spotlight: 'rgba(244, 114, 182, 0.14)',
    bracket: 'border-pink-300',
    glow: 'shadow-[0_0_10px_rgba(244,114,182,0.5)]',
  },
};

const FocusFrame: React.FC<FocusFrameProps> = ({
  children,
  className = '',
  accent = 'cyan',
  tilt = false,
  delay = 0,
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(false);
  const [pos, setPos] = useState({ x: 50, y: 50 });
  const [rotate, setRotate] = useState({ x: 0, y: 0 });

  const style = accentStyles[accent];

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const xPct = ((e.clientX - rect.left) / rect.width) * 100;
    const yPct = ((e.clientY - rect.top) / rect.height) * 100;
    setPos({ x: xPct, y: yPct });

    if (tilt) {
      const rx = ((e.clientY - rect.top) / rect.height - 0.5) * -5;
      const ry = ((e.clientX - rect.left) / rect.width - 0.5) * 5;
      setRotate({ x: rx, y: ry });
    }
  };

  const handleLeave = () => {
    setHovered(false);
    setRotate({ x: 0, y: 0 });
  };

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 28, scale: 0.97 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.55, delay, ease: [0.16, 1, 0.3, 1] }}
      onMouseEnter={() => setHovered(true)}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      data-focus-target="true"
      style={
        tilt
          ? {
              transform: `perspective(1000px) rotateX(${rotate.x}deg) rotateY(${rotate.y}deg)`,
              transition: hovered
                ? 'transform 120ms cubic-bezier(0.16, 1, 0.3, 1)'
                : 'transform 320ms cubic-bezier(0.16, 1, 0.3, 1)',
            }
          : undefined
      }
      className={`group relative cosmic-panel rounded-2xl overflow-hidden ${className}`}
    >
      {/* Mouse-tracked radial spotlight sheen */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: hovered ? 1 : 0,
          background: `radial-gradient(360px circle at ${pos.x}% ${pos.y}%, ${style.spotlight}, transparent 65%)`,
        }}
      />

      {/* Signature viewfinder brackets snapping into view on hover/focus-within */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute top-2 left-2 w-4 h-4 border-t-2 border-l-2 transition-all duration-200 ease-out opacity-0 -translate-x-1 -translate-y-1 group-hover:opacity-100 group-hover:translate-x-0 group-hover:translate-y-0 group-focus-within:opacity-100 group-focus-within:translate-x-0 group-focus-within:translate-y-0 ${style.bracket}`}
      />
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute top-2 right-2 w-4 h-4 border-t-2 border-r-2 transition-all duration-200 ease-out opacity-0 translate-x-1 -translate-y-1 group-hover:opacity-100 group-hover:translate-x-0 group-hover:translate-y-0 group-focus-within:opacity-100 group-focus-within:translate-x-0 group-focus-within:translate-y-0 ${style.bracket}`}
      />
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute bottom-2 left-2 w-4 h-4 border-b-2 border-l-2 transition-all duration-200 ease-out opacity-0 -translate-x-1 translate-y-1 group-hover:opacity-100 group-hover:translate-x-0 group-hover:translate-y-0 group-focus-within:opacity-100 group-focus-within:translate-x-0 group-focus-within:translate-y-0 ${style.bracket}`}
      />
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute bottom-2 right-2 w-4 h-4 border-b-2 border-r-2 transition-all duration-200 ease-out opacity-0 translate-x-1 translate-y-1 group-hover:opacity-100 group-hover:translate-x-0 group-hover:translate-y-0 group-focus-within:opacity-100 group-focus-within:translate-x-0 group-focus-within:translate-y-0 ${style.bracket}`}
      />

      <div className="relative z-10 h-full flex flex-col">{children}</div>
    </motion.div>
  );
};

export default FocusFrame;
