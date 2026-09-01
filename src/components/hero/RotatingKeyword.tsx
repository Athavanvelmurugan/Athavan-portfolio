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
      <AnimatePresence mode="wait">
        <motion.span
          key={keywords[index]}
          initial={{ y: 16, opacity: 0, filter: 'blur(4px)' }}
          animate={{ y: 0, opacity: 1, filter: 'blur(0px)' }}
          exit={{ y: -16, opacity: 0, filter: 'blur(4px)' }}
          transition={{ duration: 0.45, ease: 'easeInOut' }}
          className="inline-block underline decoration-blue-200 decoration-2 underline-offset-4"
        >
          {keywords[index]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
};
