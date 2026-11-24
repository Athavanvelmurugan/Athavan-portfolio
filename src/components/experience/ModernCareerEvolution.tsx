import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CAREER_EVOLUTION, WORK_EXPERIENCE } from '../../data/experience';
import { Badge } from '../ui/Badge';
import { Briefcase, Calendar, MapPin, ChevronDown, ChevronUp, CheckCircle2 } from 'lucide-react';

export const ModernCareerEvolution: React.FC = () => {
  const [expandedId, setExpandedId] = useState<string>('ai-engineer');

  const toggleExpand = (id: string) => {
    setExpandedId(expandedId === id ? '' : id);
  };

  return (
    <section id="experience" className="py-12 sm:py-16 lg:py-24 bg-white border-t border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col items-start max-w-3xl mb-8 sm:mb-12 lg:mb-16">
          <span className="text-xs font-bold tracking-wider text-blue-600 uppercase mb-2">
            Career Evolution
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Engineering Journey & Roles
          </h2>
          <p className="text-base text-slate-600 mt-3 leading-relaxed">
            From enterprise Java Spring Boot backend microservices to high-concurrency Python FastAPI services and autonomous RAG AI platforms.
          </p>
        </div>

        {/* Visual Story Evolution Marquee / Stepper */}
        <div className="mb-8 sm:mb-12 lg:mb-16 bg-slate-50 border border-slate-200 rounded-2xl sm:rounded-3xl p-4 sm:p-6 lg:p-8">
          <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-4 sm:mb-6">
            Technical Focus Progression
          </h3>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5 sm:gap-3">
            {CAREER_EVOLUTION.map((item, idx) => (
              <div key={item.step} className="p-4 bg-white border border-slate-200/90 rounded-2xl relative shadow-2xs hover:border-blue-300 transition-colors">
                <div className="flex items-center justify-between text-[10px] font-mono font-bold text-slate-400">
                  <span>STEP {item.step}</span>
                  {idx === CAREER_EVOLUTION.length - 1 && (
                    <span className="w-2 h-2 rounded-full bg-blue-600 animate-pulse" />
                  )}
                </div>
                <h4 className="font-extrabold text-slate-900 text-xs sm:text-sm mt-2">{item.title}</h4>
                <p className="text-[10px] text-slate-500 mt-1 leading-tight">{item.focus}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Roles Experience List */}
        <div className="space-y-6 max-w-5xl mx-auto">
          {WORK_EXPERIENCE.map((role) => {
            const isExpanded = expandedId === role.id;
            return (
              <div
                key={role.id}
                className={`bg-white border rounded-3xl transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] overflow-hidden ${
                  isExpanded
                    ? 'border-blue-300 shadow-xl shadow-blue-500/5'
                    : 'border-slate-200 hover:border-slate-300 shadow-xs'
                }`}
              >
                {/* Role Accordion Header */}
                <div
                  onClick={() => toggleExpand(role.id)}
                  className="p-4 sm:p-6 lg:p-8 cursor-pointer flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 select-none"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0 border border-blue-100 font-bold">
                      <Briefcase className="w-6 h-6" />
                    </div>

                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="text-xl font-bold text-slate-900 tracking-tight">{role.title}</h3>
                        <span className="text-slate-400 font-normal">@</span>
                        <span className="text-blue-600 font-bold text-lg">{role.company}</span>
                        {role.isCurrent && <Badge variant="blue" size="sm" dot>Active Role</Badge>}
                      </div>

                      <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500 mt-1.5 font-medium">
                        <span className="flex items-center gap-1">
                          <Calendar className="w-3.5 h-3.5 text-slate-400" /> {role.period}
                        </span>
                        <span className="flex items-center gap-1">
                          <MapPin className="w-3.5 h-3.5 text-slate-400" /> {role.location}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 self-end sm:self-center">
                    <span className="text-xs font-semibold text-blue-600 hidden sm:inline">
                      {isExpanded ? 'Hide Details' : 'Expand Details'}
                    </span>
                    <button
                      className="p-2 rounded-xl bg-slate-100 text-slate-600 hover:bg-slate-200 transition-colors"
                      aria-label="Toggle details"
                    >
                      {isExpanded ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                    </button>
                  </div>
                </div>

                {/* Expandable Role Details */}
                <AnimatePresence>
                  {isExpanded && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                      className="border-t border-slate-100 px-6 sm:px-8 pb-8 pt-6 bg-slate-50/50 space-y-6"
                    >
                      {/* Focus Areas */}
                      <div>
                        <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
                          Engineering Focus & Responsibilities
                        </h4>
                        <div className="flex flex-wrap gap-2">
                          {role.focus.map((f) => (
                            <Badge key={f} variant="slate" size="md">
                              {f}
                            </Badge>
                          ))}
                        </div>
                      </div>

                      {/* Detailed Bullet Achievements */}
                      <div>
                        <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">
                          Key Deliverables & Shipped Work
                        </h4>
                        <div className="space-y-2.5">
                          {role.detailedBullets.map((bullet, idx) => (
                            <div key={idx} className="flex items-start gap-2.5 text-xs text-slate-700 font-medium leading-relaxed">
                              <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                              <span>{bullet}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Technologies Used */}
                      <div>
                        <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
                          Technologies Employed
                        </h4>
                        <div className="flex flex-wrap gap-1.5">
                          {role.technologies.map((t) => (
                            <span key={t} className="px-2.5 py-1 bg-white border border-slate-200 rounded-lg text-xs font-mono text-slate-800">
                              {t}
                            </span>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
