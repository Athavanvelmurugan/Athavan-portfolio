import React from 'react';
import { motion } from 'framer-motion';
import { PERSONAL_DATA } from '../../data/personal';
import { Sparkles } from 'lucide-react';

export const ExpertiseMarquee: React.FC = () => {
  const items = [...PERSONAL_DATA.expertiseTicker, ...PERSONAL_DATA.expertiseTicker];

  return (
    <section aria-label="Core engineering expertise" className="py-4 bg-slate-900 text-white overflow-hidden border-y border-slate-800">
      <ul className="sr-only">
        {PERSONAL_DATA.expertiseTicker.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
      <div aria-hidden="true" className="flex w-full overflow-hidden select-none">
        <motion.div
          animate={{ x: ['0%', '-50%'] }}
          transition={{
            duration: 35,
            ease: 'linear',
            repeat: Infinity,
          }}
          className="flex items-center gap-8 shrink-0 whitespace-nowrap"
        >
          {items.map((item, idx) => (
            <div key={idx} className="flex items-center gap-8 text-xs sm:text-sm font-semibold tracking-wider text-slate-300">
              <span className="hover:text-blue-400 transition-colors cursor-default">{item}</span>
              <Sparkles className="w-3.5 h-3.5 text-blue-500 shrink-0" />
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
