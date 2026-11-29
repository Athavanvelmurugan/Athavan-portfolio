import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface RotatingKeywordProps {
  keywords: string[];
}

export const RotatingKeyword: React.FC<RotatingKeywordProps> = ({ keywords }) => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % keywords.length);
    }, 2800);
    return () => clearInterval(timer);
  }, [keywords]);

  return (
    <span className="inline-block relative min-w-[170px] sm:min-w-[210px] text-blue-600 font-extrabold text-left align-bottom">
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={keywords[index]}
          initial={{ y: 12, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -12, opacity: 0 }}
          transition={{ duration: 0.35, ease: 'easeInOut' }}
          className="inline-block underline decoration-blue-200 decoration-2 underline-offset-4"
        >
          {keywords[index]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
};
