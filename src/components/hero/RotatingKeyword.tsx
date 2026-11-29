import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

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
      <motion.span
        key={keywords[index]}
        initial={{ y: 6, opacity: 0.45 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.25, ease: 'easeOut' }}
        className="inline-block underline decoration-blue-200 decoration-2 underline-offset-4"
      >
        {keywords[index]}
      </motion.span>
    </span>
  );
};
