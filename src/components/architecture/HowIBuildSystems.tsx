import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { HOW_I_BUILD_SYSTEMS_STEPS } from '../../data/architecture';
import { ArrowRight, CheckCircle2 } from 'lucide-react';

export const HowIBuildSystems: React.FC = () => {
  const [activeStep, setActiveStep] = useState(0);

  return (
    <section id="systems" className="py-12 sm:py-16 lg:py-24 bg-white border-t border-slate-200/80 overflow-hidden scroll-mt-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          
          {/* Left Column: Sticky Large Title */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-32 space-y-6">
              <span className="text-xs font-bold tracking-wider text-blue-600 uppercase">
                Engineering Methodology
              </span>
              <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black text-slate-900 tracking-tight leading-none">
                HOW I<br />
                BUILD<br />
                <span className="text-blue-600">SYSTEMS.</span>
              </h2>
              <p className="text-base text-slate-600 leading-relaxed max-w-md">
                Systems thinking from first principles. Before writing a single line of code, every architectural decision is evaluated for performance, scalability, data isolation, and AI integration readiness.
              </p>

              {/* Step Selector Pills for Easy Mobile & Desktop Navigation */}
              <div className="flex flex-wrap gap-2 pt-4">
                {HOW_I_BUILD_SYSTEMS_STEPS.map((step, idx) => (
                  <button
                    key={step.number}
                    onClick={() => setActiveStep(idx)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-mono font-bold transition-all cursor-pointer ${
                      activeStep === idx
                        ? 'bg-blue-600 text-white shadow-sm'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    }`}
                  >
                    STEP {step.number}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Scroll Steps with Scrolltide Step Path */}
          <div className="lg:col-span-7 relative pl-4 sm:pl-8 space-y-8">
            {/* Scrolltide Continuous Vertical Step Path Conduit */}
            <div className="absolute left-0 top-8 bottom-8 w-0.5 bg-slate-200">
              {/* Active Progress Conduit Bar */}
              <motion.div
                className="w-full bg-gradient-to-b from-blue-600 via-indigo-500 to-blue-400 rounded-full"
                animate={{
                  height: `${((activeStep + 1) / HOW_I_BUILD_SYSTEMS_STEPS.length) * 100}%`,
                }}
                transition={{ type: 'spring', stiffness: 200, damping: 25 }}
              />
            </div>

            {HOW_I_BUILD_SYSTEMS_STEPS.map((step, idx) => {
              const isActive = activeStep === idx;
              return (
                <div key={step.number} className="relative">
                  {/* Step Path Node Indicator */}
                  <motion.div
                    animate={{
                      scale: isActive ? 1.25 : 1,
                      backgroundColor: isActive ? '#2563eb' : '#cbd5e1',
                      borderColor: isActive ? '#93c5fd' : '#ffffff',
                    }}
                    transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                    className="absolute -left-[21px] sm:-left-[37px] top-8 w-3 h-3 rounded-full border-2 border-white shadow-xs z-10"
                  />

                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-50px' }}
                    onViewportEnter={() => setActiveStep(idx)}
                    className={`p-5 sm:p-8 rounded-2xl sm:rounded-3xl border transition-all duration-300 ${
                      isActive
                        ? 'bg-slate-50 border-blue-300 shadow-xl shadow-blue-500/5'
                        : 'bg-white border-slate-200 hover:border-slate-300 shadow-xs'
                    }`}
                  >
                  {/* Step Header */}
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs font-mono font-bold text-blue-600 bg-blue-100/80 px-3 py-1 rounded-full">
                      STEP {step.number}
                    </span>
                    <span className="text-xs font-medium text-slate-400 font-mono">
                      Phase 0{idx + 1} of 05
                    </span>
                  </div>

                  <h3 className="text-2xl font-extrabold text-slate-900 tracking-tight">
                    {step.title}
                  </h3>
                  <p className="text-sm font-semibold text-blue-700 mt-1">
                    {step.subtitle}
                  </p>

                  <p className="text-sm text-slate-600 mt-3 leading-relaxed">
                    {step.description}
                  </p>

                  {/* Visual Node Pipeline Representation */}
                  <div className="mt-6 p-4 bg-white border border-slate-200 rounded-2xl">
                    <span className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-wider block mb-3">
                      Pipeline Visual Flow
                    </span>
                    <div className="flex flex-wrap items-center gap-2 text-xs font-medium">
                      {step.visualNodes.map((node, nIdx) => (
                        <React.Fragment key={node}>
                          <span className="px-3 py-1.5 bg-slate-50 border border-slate-200 text-slate-800 rounded-xl font-mono text-xs font-semibold shadow-2xs">
                            {node}
                          </span>
                          {nIdx < step.visualNodes.length - 1 && (
                            <ArrowRight className="w-4 h-4 text-blue-500 shrink-0" />
                          )}
                        </React.Fragment>
                      ))}
                    </div>
                  </div>

                  {/* Key Actions List */}
                  <div className="mt-6 space-y-2">
                    {step.keyActions.map((action, aIdx) => (
                      <div key={aIdx} className="flex items-start gap-2 text-xs text-slate-700 font-medium">
                        <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                        <span>{action}</span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              </div>
            );
          })}
          </div>

        </div>
      </div>
    </section>
  );
};
