import React from 'react';
import { motion } from 'framer-motion';
import { PERSONAL_DATA, ENGINEERING_METRICS } from '../../data/personal';
import { ArrowRight, Brain } from 'lucide-react';

export const AboutSystemsThinking: React.FC = () => {
  const systemFlow = [
    { title: 'Problem', sub: 'Domain & SLA Analysis' },
    { title: 'Architecture', sub: 'Microservices & Isolation' },
    { title: 'Backend', sub: 'FastAPI & Async Services' },
    { title: 'Data', sub: 'PostgreSQL & ORM Modeling' },
    { title: 'AI', sub: 'Azure OpenAI & RAG Engine' },
    { title: 'Automation', sub: 'Self-Healing & Observability' },
  ];

  return (
    <section id="about" className="py-12 sm:py-16 lg:py-24 bg-slate-50/60 border-t border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-center">
          
          {/* Left Side Column */}
          <div className="lg:col-span-6 space-y-5 sm:space-y-6">
            <span className="text-xs font-bold tracking-wider text-blue-600 uppercase">
              Engineering Philosophy
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">
              Building Beyond Features.
            </h2>
            
            <p className="text-base text-slate-600 leading-relaxed">
              Software engineering at scale requires more than stitching together APIs. I focus on understanding how systems operate end-to-end — from database schema design and data isolation to async microservices, vector search indexing, and resilient AI agent orchestration.
            </p>

            <div className="p-4 sm:p-6 bg-white border border-slate-200 rounded-2xl shadow-xs space-y-3">
              <h3 className="font-bold text-slate-900 text-sm flex items-center gap-2">
                <Brain className="w-4 h-4 text-blue-600" /> Core Engineering Mindset
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                "{PERSONAL_DATA.philosophy}"
              </p>
            </div>

            {/* End-to-End Pipeline Visualization */}
            <div className="pt-4">
              <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">
                End-to-End Systems Continuum
              </h4>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-xs">
                {systemFlow.map((step, idx) => (
                  <div key={step.title} className="p-3 bg-white border border-slate-200 rounded-xl">
                    <div className="flex items-center justify-between text-[10px] text-blue-600 font-mono font-bold">
                      <span>0{idx + 1}</span>
                      {idx < systemFlow.length - 1 && <ArrowRight className="w-3 h-3 text-slate-300" />}
                    </div>
                    <span className="font-bold text-slate-900 block mt-1">{step.title}</span>
                    <span className="text-[10px] text-slate-500 block leading-tight">{step.sub}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Side Column - Metrics Cards Grid */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {ENGINEERING_METRICS.map((metric) => (
              <motion.div
                key={metric.label}
                whileHover={{ y: -4 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="p-6 bg-white border border-slate-200/90 hover:border-blue-300 rounded-3xl shadow-xs hover:shadow-xl hover:shadow-blue-500/5 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] flex flex-col justify-between"
              >
                <div>
                  <span className="text-4xl font-black text-blue-600 tracking-tight font-mono">
                    {metric.value}
                  </span>
                  <h3 className="font-bold text-slate-900 text-base mt-2">
                    {metric.label}
                  </h3>
                  <p className="text-xs font-semibold text-slate-500 mt-0.5">
                    {metric.sublabel}
                  </p>
                </div>
                <p className="text-xs text-slate-600 mt-4 pt-4 border-t border-slate-100 leading-relaxed">
                  {metric.description}
                </p>
              </motion.div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
};
