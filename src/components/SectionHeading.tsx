import React from 'react';
import { motion } from 'framer-motion';

interface SectionHeadingProps {
  lead: string;
  outline: string;
  caption: string;
  kicker?: string;
}

const SectionHeading: React.FC<SectionHeadingProps> = ({ lead, outline, caption, kicker }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
      className="text-center mb-16 max-w-4xl mx-auto"
    >
      {/* Top hollow accent bar mirroring the template's header rule */}
      <div className="flex items-center justify-center gap-4 mb-4">
        <motion.span
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="origin-right flex-1 max-w-[160px] h-1.5 border border-purple-300/45 rounded-[1px]"
        />
        {kicker && (
          <span className="font-mono text-xs tracking-[0.2em] text-sky-300/90 uppercase whitespace-nowrap">
            {kicker}
          </span>
        )}
        <motion.span
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="origin-left flex-1 max-w-[160px] h-1.5 border border-sky-300/45 rounded-[1px]"
        />
      </div>

      <h2 className="font-display text-4xl md:text-5xl font-bold tracking-tight text-slate-50 mb-4">
        <span>{lead} </span>
        <span className="text-galaxy-outline">{outline}</span>
      </h2>

      <p className="text-base md:text-lg text-slate-300/85 max-w-2xl mx-auto leading-relaxed">
        {caption}
      </p>
    </motion.div>
  );
};

export default SectionHeading;
