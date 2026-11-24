import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { TECHNOLOGIES, TECH_CATEGORIES } from '../../data/technologies';
import type { TechItem } from '../../types';
import { Modal } from '../ui/Modal';
import { Badge } from '../ui/Badge';
import { InteractiveStackStage } from './InteractiveStackStage';
import { Cpu, Brain, Database, Server, Play, Sparkles, Terminal, ArrowRight, Code, Layers, Lock, Globe, Search, Network, Sliders, Activity, FileText, Zap, Box, RefreshCw } from 'lucide-react';

export const TechnologyEcosystem: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeTech, setActiveTech] = useState<TechItem | null>(null);
  const [viewMode, setViewMode] = useState<'stage' | 'grid'>('stage');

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
    <section className="py-24 bg-slate-50/60 border-t border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header with View Mode Switcher */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="max-w-3xl">
            <span className="text-xs font-bold tracking-wider text-blue-600 uppercase mb-2 block">
              Technical Capabilities
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              Technology Ecosystem & Stack
            </h2>
            <p className="text-base text-slate-600 mt-3 leading-relaxed">
              Production-proven tools and architectural frameworks. Explore the interactive physics playground or switch to the categorized system grid to inspect deep implementation notes.
            </p>
          </div>

          {/* Mídé-style View Mode Switcher */}
          <div className="flex items-center gap-1.5 p-1 bg-slate-200/80 rounded-2xl border border-slate-300/80 shrink-0 self-start md:self-auto">
            <button
              onClick={() => setViewMode('stage')}
              className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                viewMode === 'stage'
                  ? 'bg-white text-blue-600 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5" />
              Physics Stage
            </button>
            <button
              onClick={() => setViewMode('grid')}
              className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                viewMode === 'grid'
                  ? 'bg-white text-blue-600 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              Detailed Grid
            </button>
          </div>
        </div>

        {/* View Mode 1: Interactive Physics Stage */}
        {viewMode === 'stage' && (
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="mb-8"
          >
            <InteractiveStackStage />
          </motion.div>
        )}

        {/* View Mode 2: Full Architecture Grid */}
        {viewMode === 'grid' && (
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* Category Tabs */}
            <div className="flex flex-wrap gap-2 mb-10">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-xl text-xs font-semibold tracking-wide transition-all cursor-pointer ${
                    selectedCategory === cat
                      ? 'bg-blue-600 text-white shadow-sm border border-blue-500'
                      : 'bg-white text-slate-600 hover:text-slate-900 border border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Interactive Technology Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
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
                    className="group bg-white border border-slate-200 hover:border-blue-300 rounded-2xl p-5 shadow-xs hover:shadow-xl hover:shadow-blue-500/5 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] cursor-pointer flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <div className="p-2 bg-blue-50 rounded-xl group-hover:bg-blue-100/80 transition-colors">
                          {getIcon(tech.iconName)}
                        </div>
                        <span className="text-[10px] font-mono font-semibold px-2 py-0.5 rounded-full bg-slate-100 text-slate-600">
                          {tech.category}
                        </span>
                      </div>
                      <h3 className="text-base font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
                        {tech.name}
                      </h3>
                      <p className="text-xs text-slate-500 mt-1 line-clamp-2">
                        {tech.usedFor}
                      </p>
                    </div>

                    <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                      <span className="font-mono text-[11px] text-blue-600 font-medium">
                        {tech.experienceLevel}
                      </span>
                      <span className="text-slate-400 group-hover:text-blue-600 transition-colors">
                        <ArrowRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </motion.div>
        )}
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
