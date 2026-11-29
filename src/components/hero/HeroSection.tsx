import React from 'react';
import { Button } from '../ui/Button';
import { LiquidGlassButton } from '../ui/LiquidGlassButton';
import { Badge } from '../ui/Badge';
import { RotatingKeyword } from './RotatingKeyword';
import { PERSONAL_DATA, ENGINEERING_METRICS } from '../../data/personal';
import { FileText, MapPin } from 'lucide-react';

interface HeroSectionProps {
  onOpenResume: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onOpenResume }) => {
  return (
    <section id="hero" className="relative min-h-0 lg:min-h-[70vh] flex items-center pt-22 sm:pt-28 lg:pt-28 pb-10 sm:pb-14 lg:pb-16 overflow-hidden bg-white">
      {/* Background ambient lighting */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-tr from-blue-100/40 to-slate-100/40 rounded-full blur-3xl -z-10 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="max-w-4xl">
          
          {/* Main Column - Headline & Bio */}
          <div className="flex flex-col items-start text-left">
            {/* Step 1: Label */}
            <div className="flex flex-wrap items-center gap-2 mb-3 sm:mb-4">
              <Badge variant="blue" size="md" dot>
                AI ENGINEER
              </Badge>
              <span className="text-xs font-semibold text-slate-500 flex items-center gap-1">
                <MapPin className="w-3 h-3 text-slate-400 shrink-0" /> Chennai, India
              </span>
            </div>

            {/* Step 2: Name */}
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight leading-[1.1]">
              Hi, I'm <span className="text-slate-900">Athavan V.</span>
            </h1>

            {/* Step 3: Rotating Headline */}
            <div className="text-xl sm:text-3xl lg:text-4xl font-bold text-slate-800 tracking-tight mt-2.5 sm:mt-3 leading-snug">
              I build{' '}
              <RotatingKeyword keywords={PERSONAL_DATA.rotatingKeywords} />
              <br />
              systems that solve real-world problems.
            </div>

            {/* Step 4: Supporting Description */}
            <p className="text-sm sm:text-lg text-slate-600 font-normal leading-relaxed mt-4 sm:mt-6 max-w-2xl">
              {PERSONAL_DATA.bio}
            </p>

            {/* Step 5: Buttons */}
            <div className="flex flex-wrap items-center gap-3 sm:gap-4 mt-5 sm:mt-8">
              <LiquidGlassButton href="#projects" size="lg">
                Explore My Work
              </LiquidGlassButton>
              <Button
                variant="outline"
                size="lg"
                iconLeft={<FileText className="w-4 h-4 text-blue-600" />}
                onClick={onOpenResume}
              >
                View Resume
              </Button>
            </div>

            {/* Quick Metrics Badges - 2 Honest, Verified Proof Points */}
            <div className="grid grid-cols-2 gap-6 sm:gap-8 mt-7 sm:mt-10 pt-6 sm:pt-8 border-t border-slate-100 w-full max-w-lg">
              {ENGINEERING_METRICS.slice(0, 2).map((metric, idx) => (
                <div key={idx}>
                  <span className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                    {metric.value}
                  </span>
                  <p className="text-xs font-semibold text-slate-600 mt-0.5">
                    {metric.label}
                  </p>
                  <p className="text-xs text-slate-500 mt-0.5 font-medium">
                    {metric.sublabel}
                  </p>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
