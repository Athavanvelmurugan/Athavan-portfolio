import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { TECHNOLOGIES, TECH_CATEGORIES } from '../../data/technologies';
import type { TechItem } from '../../types';
import { Modal } from '../ui/Modal';
import { Badge } from '../ui/Badge';
import { Cpu, Brain, Database, Server, Play, Sparkles, Terminal, ArrowRight, Code, Layers, Lock, Globe, Search, Network, Sliders, Activity, FileText, Zap, Box, RefreshCw } from 'lucide-react';

export const TechnologyEcosystem: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeTech, setActiveTech] = useState<TechItem | null>(null);

  const categories = ['All', ...TECH_CATEGORIES];

  const filteredTechs = selectedCategory === 'All'
    ? TECHNOLOGIES
    : TECHNOLOGIES.filter((t) => t.category === selectedCategory);

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Sparkles': return <Sparkles className="w-5 h-5 text-blue-600" />;
      case 'Cpu': return <Cpu className="w-5 h-5 text-blue-600" />;
      case 'Brain': return <Brain className="w-5 h-5 text-blue-600" />;
      case 'Zap': return <Zap className="w-5 h-5 text-blue-600" />;
      case 'Code': return <Code className="w-5 h-5 text-blue-600" />;
      case 'Search': return <Search className="w-5 h-5 text-blue-600" />;
      case 'Network': return <Network className="w-5 h-5 text-blue-600" />;
      case 'Sliders': return <Sliders className="w-5 h-5 text-blue-600" />;
      case 'Activity': return <Activity className="w-5 h-5 text-blue-600" />;
      case 'FileText': return <FileText className="w-5 h-5 text-blue-600" />;
      case 'Terminal': return <Terminal className="w-5 h-5 text-blue-600" />;
      case 'Lock': return <Lock className="w-5 h-5 text-blue-600" />;
      case 'Globe': return <Globe className="w-5 h-5 text-blue-600" />;
      case 'Database': return <Database className="w-5 h-5 text-blue-600" />;
      case 'Layers': return <Layers className="w-5 h-5 text-blue-600" />;
      case 'Play': return <Play className="w-5 h-5 text-blue-600" />;
      case 'RefreshCw': return <RefreshCw className="w-5 h-5 text-blue-600" />;
      case 'Box': return <Box className="w-5 h-5 text-blue-600" />;
      default: return <Server className="w-5 h-5 text-blue-600" />;
    }
  };

  return (
    <section className="py-12 sm:py-16 lg:py-24 bg-slate-50/60 border-t border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col items-start max-w-3xl mb-8 sm:mb-10 lg:mb-12">
          <span className="text-xs font-bold tracking-wider text-blue-600 uppercase mb-2 block">
            Technical Capabilities
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Technology Ecosystem & Stack
          </h2>
          <p className="text-base text-slate-600 mt-3 leading-relaxed">
            Production-proven tools and architectural frameworks. Select any technology node to examine its specific engineering purpose and implementation context across systems.
          </p>
        </div>

        {/* Category Filter Tabs with Horizontal Mobile Scrolling */}
        <div className="flex gap-2 overflow-x-auto pb-2 mb-6 sm:mb-8 lg:mb-10 no-scrollbar sm:flex-wrap">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3.5 sm:px-4 py-2 rounded-xl text-xs font-semibold tracking-wide shrink-0 transition-all cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-blue-600 text-white shadow-sm border border-blue-500 font-bold'
                  : 'bg-white text-slate-600 hover:text-slate-900 border border-slate-200 hover:bg-slate-50'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Interactive Technology Cards Grid: 2 columns on mobile, 4 on desktop */}
        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          <AnimatePresence mode="popLayout">
            {filteredTechs.map((tech) => (
              <motion.div
                key={tech.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                whileHover={{ y: -4 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                onClick={() => setActiveTech(tech)}
                className="group bg-white border border-slate-200 hover:border-blue-300 rounded-2xl p-3.5 sm:p-5 shadow-xs hover:shadow-xl hover:shadow-blue-500/5 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] cursor-pointer flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-1.5 mb-2.5 sm:mb-3">
                    <div className="p-1.5 sm:p-2 bg-blue-50 rounded-xl group-hover:bg-blue-100/80 transition-colors">
                      {getIcon(tech.iconName)}
                    </div>
                    <span className="text-[9px] sm:text-[10px] font-mono font-semibold px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 truncate max-w-[100px]">
                      {tech.category}
                    </span>
                  </div>
                  <h3 className="text-sm sm:text-base font-bold text-slate-900 group-hover:text-blue-600 transition-colors leading-snug">
                    {tech.name}
                  </h3>
                  <p className="text-[11px] sm:text-xs text-slate-500 mt-1 line-clamp-2 leading-tight">
                    {tech.usedFor}
                  </p>
                </div>

                <div className="mt-3 sm:mt-4 pt-2 sm:pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] sm:text-xs">
                  <span className="font-mono text-[10px] sm:text-[11px] text-blue-600 font-medium truncate">
                    {tech.experienceLevel}
                  </span>
                  <span className="text-slate-400 group-hover:text-blue-600 transition-colors shrink-0">
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>

      {/* Tech Detail Modal */}
      <Modal
        isOpen={!!activeTech}
        onClose={() => setActiveTech(null)}
        title={activeTech?.name}
        subtitle={`${activeTech?.category} • ${activeTech?.experienceLevel}`}
        maxWidth="xl"
      >
        {activeTech && (
          <div className="space-y-6">
            <div>
              <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">
                Used For
              </h4>
              <p className="text-sm font-semibold text-slate-900 bg-slate-50 p-3.5 rounded-xl border border-slate-200/80">
                {activeTech.usedFor}
              </p>
            </div>

            <div>
              <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">
                Engineering Purpose & Implementation
              </h4>
              <p className="text-sm text-slate-700 leading-relaxed bg-blue-50/50 p-4 rounded-xl border border-blue-100">
                {activeTech.engineeringPurpose}
              </p>
            </div>

            <div>
              <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
                Relevant Shipped Systems
              </h4>
              <div className="flex flex-wrap gap-2">
                {activeTech.relevantProjects.map((p) => (
                  <Badge key={p} variant="blue" size="md">
                    {p}
                  </Badge>
                ))}
              </div>
            </div>
          </div>
        )}
      </Modal>
    </section>
  );
};
