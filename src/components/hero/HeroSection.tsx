import React from 'react';
import { motion, type Variants } from 'framer-motion';
import { Button } from '../ui/Button';
import { LiquidGlassButton } from '../ui/LiquidGlassButton';
import { Badge } from '../ui/Badge';
import { RotatingKeyword } from './RotatingKeyword';
import { HeroArchitecture } from './HeroArchitecture';
import { PERSONAL_DATA } from '../../data/personal';
import { FileText, MapPin } from 'lucide-react';

interface HeroSectionProps {
  onOpenResume: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onOpenResume }) => {
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
    },
  };

  return (
    <section id="hero" className="relative min-h-0 lg:min-h-[90vh] flex items-center pt-20 sm:pt-24 lg:pt-28 pb-10 sm:pb-14 lg:pb-16 overflow-hidden bg-white">
      {/* Background ambient lighting */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-tr from-blue-100/40 to-slate-100/40 rounded-full blur-3xl -z-10 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column - Headline & Bio */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="lg:col-span-7 flex flex-col items-start text-left"
          >
            {/* Step 1: Label */}
            <motion.div variants={itemVariants} className="flex items-center gap-2 mb-4">
              <Badge variant="blue" size="md" dot>
                AI ENGINEER
              </Badge>
              <span className="text-xs font-semibold text-slate-500 flex items-center gap-1">
                <MapPin className="w-3 h-3 text-slate-400" /> Chennai, India
              </span>
            </motion.div>

            {/* Step 2: Name */}
            <motion.h1
              variants={itemVariants}
              className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight leading-[1.1]"
            >
              Hi, I'm <span className="text-slate-900">Athavan V.</span>
            </motion.h1>

            {/* Step 3: Rotating Headline */}
            <motion.div
              variants={itemVariants}
              className="text-2xl sm:text-3xl lg:text-4xl font-bold text-slate-800 tracking-tight mt-3 leading-snug"
            >
              I build{' '}
              <RotatingKeyword keywords={PERSONAL_DATA.rotatingKeywords} />
              <br />
              systems that solve real-world problems.
            </motion.div>

            {/* Step 4: Supporting Description */}
            <motion.p
              variants={itemVariants}
              className="text-base sm:text-lg text-slate-600 font-normal leading-relaxed mt-6 max-w-2xl"
            >
              {PERSONAL_DATA.bio}
            </motion.p>

            {/* Step 5: Buttons */}
            <motion.div
              variants={itemVariants}
              className="flex flex-wrap items-center gap-4 mt-8"
            >
              <a href="#systems">
                <LiquidGlassButton size="lg">
                  Explore My Work
                </LiquidGlassButton>
              </a>
              <Button
                variant="outline"
                size="lg"
                iconLeft={<FileText className="w-4 h-4 text-blue-600" />}
                onClick={onOpenResume}
              >
                View Resume
              </Button>
            </motion.div>

            {/* Quick Metrics Badges */}
            <motion.div
              variants={itemVariants}
              className="grid grid-cols-2 sm:grid-cols-3 gap-4 mt-10 pt-8 border-t border-slate-100 w-full"
            >
              <div>
                <span className="text-2xl font-bold text-slate-900 tracking-tight">300+</span>
                <p className="text-xs font-medium text-slate-500 mt-0.5">DSA Problems Solved</p>
              </div>
              <div>
                <span className="text-2xl font-bold text-blue-600 tracking-tight">RAG & LLM</span>
                <p className="text-xs font-medium text-slate-500 mt-0.5">Azure AI & Bedrock</p>
              </div>
              <div className="col-span-2 sm:col-span-1">
                <span className="text-2xl font-bold text-slate-900 tracking-tight">3+ Live</span>
                <p className="text-xs font-medium text-slate-500 mt-0.5">Enterprise AI Systems</p>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Column - Architecture Visualization (Visible on desktop/laptop, hidden on mobile to prioritize instant project visibility) */}
          <div className="hidden lg:flex lg:col-span-5 w-full justify-center">
            <HeroArchitecture />
          </div>

        </div>
      </div>
    </section>
  );
};
