import React from 'react';
import { motion } from 'framer-motion';
import { TECH_STACK_GROUPS } from '../../data/technologies';
import { Badge } from '../ui/Badge';
import { Brain, Server, Database, Terminal } from 'lucide-react';

export const TechnologyEcosystem: React.FC = () => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Brain':
        return <Brain className="w-5 h-5 text-blue-600" />;
      case 'Server':
        return <Server className="w-5 h-5 text-blue-600" />;
      case 'Database':
        return <Database className="w-5 h-5 text-blue-600" />;
      case 'Terminal':
      default:
        return <Terminal className="w-5 h-5 text-blue-600" />;
    }
  };

  return (
    <section id="skills" className="py-12 sm:py-16 lg:py-24 bg-slate-50/60 border-t border-slate-200/80 scroll-mt-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col items-start max-w-3xl mb-8 sm:mb-12">
          <div className="flex items-center gap-2 mb-2">
            <Badge variant="blue" size="sm">
              TECHNICAL STACK
            </Badge>
            <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-slate-200/70 text-slate-700">
              4 Core Domains
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Skills & Technology Ecosystem
          </h2>
          <p className="text-base text-slate-600 mt-3 leading-relaxed">
            Applied technical capabilities across production AI models, distributed backends, isolated database schemas, and automated testing infrastructure.
          </p>
        </div>

        {/* 4 Clean Category Rows / Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {TECH_STACK_GROUPS.map((group, index) => (
            <motion.div
              key={group.id}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.08 }}
              className="bg-white border border-slate-200/90 rounded-2xl sm:rounded-3xl p-5 sm:p-7 shadow-xs hover:shadow-lg hover:shadow-blue-500/5 hover:border-blue-200 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                {/* Header with Icon & Domain Name */}
                <div className="flex items-center gap-3.5 mb-2.5">
                  <div className="w-10 h-10 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center shrink-0">
                    {getIcon(group.iconName)}
                  </div>
                  <div>
                    <h3 className="text-base sm:text-lg font-bold text-slate-900 tracking-tight">
                      {group.title}
                    </h3>
                    <p className="text-xs text-slate-500 leading-tight">
                      {group.description}
                    </p>
                  </div>
                </div>

                {/* Technology Chips */}
                <div className="flex flex-wrap gap-2 pt-4">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1.5 bg-slate-50 hover:bg-blue-50 text-slate-700 hover:text-blue-700 border border-slate-200/80 hover:border-blue-200/80 rounded-xl text-xs font-mono font-medium transition-colors cursor-default"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {/* Sub-label count */}
              <div className="mt-5 pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] font-mono text-slate-400">
                <span>{group.skills.length} Technologies</span>
                <span className="text-blue-600 font-semibold">Production Applied</span>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
