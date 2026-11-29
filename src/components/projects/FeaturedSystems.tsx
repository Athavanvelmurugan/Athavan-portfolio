import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FEATURED_PROJECTS } from '../../data/projects';
import { ProjectCard } from './ProjectCard';
import type { Project } from '../../types';

interface FeaturedSystemsProps {
  onSelectProject: (project: Project) => void;
}

export const FeaturedSystems: React.FC<FeaturedSystemsProps> = ({ onSelectProject }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = [
    'All',
    'Multimodal AI & Video Intelligence',
    'Healthcare AI & RAG',
    'Autonomous AI & Agents',
  ];

  const filteredProjects = selectedCategory === 'All'
    ? FEATURED_PROJECTS
    : FEATURED_PROJECTS.filter((p) => p.category === selectedCategory);

  return (
    <section id="projects" className="py-12 sm:py-16 lg:py-24 bg-slate-50/60 border-t border-slate-200/80 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col items-start max-w-3xl mb-8 sm:mb-10 lg:mb-12">
          <div className="flex flex-wrap items-center gap-2 mb-2">
            <span className="text-xs font-bold tracking-wider text-blue-600 uppercase">
              Production Software Architecture
            </span>
            <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-blue-100 text-blue-700 whitespace-nowrap shrink-0">
              3 Systems Shipped
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight">
            Featured Projects & Systems
          </h2>
          <p className="text-base text-slate-600 mt-3 leading-relaxed">
            Production AI systems built end-to-end. Spanning multimodal video intelligence, clinical RAG pipelines, and autonomous agent test runners.
          </p>
        </div>

        {/* Project Category Filter Tabs with Horizontal Thumb Scroll on mobile */}
        <div className="flex gap-2 overflow-x-auto pb-2 mb-6 sm:mb-8 lg:mb-10 no-scrollbar sm:flex-wrap">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`min-h-[44px] inline-flex items-center px-4 py-2.5 rounded-xl text-xs font-semibold tracking-wide shrink-0 transition-all cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-blue-600 text-white shadow-sm border border-blue-500 font-bold'
                  : 'bg-white text-slate-600 hover:text-slate-900 border border-slate-200 hover:bg-slate-50'
              }`}
            >
              {cat === 'All' ? 'All Projects (3)' : cat}
            </button>
          ))}
        </div>

        {/* Project Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
              >
                <ProjectCard project={project} onSelect={onSelectProject} />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
};
