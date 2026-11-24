import React, { useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import type { Project } from '../../types';
import { Badge } from '../ui/Badge';
import { ArrowRight, Activity, Sparkles } from 'lucide-react';

interface ProjectCardProps {
  project: Project;
  onSelect: (project: Project) => void;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ project, onSelect }) => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  // Amicro 3D Tilt Spring Configuration (stiffness: 200, damping: 20, mass: 0.5)
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const mouseXSpring = useSpring(x, { damping: 20, stiffness: 200, mass: 0.5 });
  const mouseYSpring = useSpring(y, { damping: 20, stiffness: 200, mass: 0.5 });
  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ['4.5deg', '-4.5deg']);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ['-4.5deg', '4.5deg']);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const currentX = e.clientX - rect.left;
    const currentY = e.clientY - rect.top;
    setMousePos({ x: currentX, y: currentY });

    // Calculate percentage (-0.5 to 0.5) for 3D tilt
    const xPct = currentX / rect.width - 0.5;
    const yPct = currentY / rect.height - 0.5;
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      layoutId={`project-card-${project.id}`}
      style={{
        rotateX,
        rotateY,
        transformStyle: 'preserve-3d',
        boxShadow: isHovered
          ? 'inset 0 1px 0 0 rgba(255, 255, 255, 0.9), 0 25px 35px -12px rgba(37, 99, 235, 0.12)'
          : undefined,
      }}
      whileHover={{ y: -8 }}
      transition={{ duration: 0.35, ease: [0.23, 1, 0.32, 1] }}
      onClick={() => onSelect(project)}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      className="relative group bg-white border border-slate-200/90 hover:border-blue-400/80 rounded-3xl p-6 sm:p-8 shadow-xs hover:shadow-2xl hover:shadow-blue-500/10 transition-all duration-300 cursor-pointer flex flex-col justify-between overflow-hidden"
    >
      {/* Amicro Dynamic Spotlight Overlay tracking cursor */}
      <div
        className="pointer-events-none absolute -inset-px rounded-3xl transition-opacity duration-300 z-0"
        style={{
          background: `radial-gradient(420px circle at ${mousePos.x}px ${mousePos.y}px, rgba(37, 99, 235, 0.09), transparent 80%)`,
          opacity: isHovered ? 1 : 0,
        }}
      />

      {/* Mídé-style Floating Cursor Hover Pill Follower */}
      {isHovered && (
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.85 }}
          transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
          className="pointer-events-none absolute z-30 hidden md:flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-900/90 text-white text-[11px] font-semibold tracking-wide backdrop-blur-md shadow-xl border border-white/20 whitespace-nowrap"
          style={{
            left: Math.min(Math.max(mousePos.x - 70, 16), 260),
            top: Math.max(mousePos.y - 42, 12),
          }}
        >
          <Sparkles className="w-3 h-3 text-blue-400" />
          <span>Case Study & Architecture</span>
        </motion.div>
      )}

      <div className="relative z-10">
        {/* Header Category & Badge */}
        <div className="flex items-center justify-between gap-2 mb-4">
          <Badge variant="blue" size="sm" dot>
            {project.category}
          </Badge>
          <span className="text-[11px] font-mono text-slate-400 font-medium">
            Production System
          </span>
        </div>

        {/* Project Title */}
        <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight group-hover:text-blue-600 transition-colors">
          {project.title}
        </h3>

        {/* Short Description */}
        <p className="text-sm text-slate-600 leading-relaxed mt-3 font-normal">
          {project.shortDescription}
        </p>

        {/* Technology Tags with Mídé-style Hover Delays */}
        <div className="flex flex-wrap gap-1.5 mt-5">
          {project.technologies.slice(0, 6).map((tech, idx) => (
            <span
              key={tech}
              style={{
                transitionDelay: isHovered ? `${idx * 25}ms` : '0ms',
              }}
              className="px-2.5 py-1 bg-slate-100/80 group-hover:bg-blue-50/70 border border-slate-200/60 group-hover:border-blue-200/60 rounded-lg text-xs font-mono text-slate-700 group-hover:text-blue-700 transition-all duration-300"
            >
              {tech}
            </span>
          ))}
          {project.technologies.length > 6 && (
            <span className="px-2 py-1 bg-slate-100 text-slate-500 rounded-lg text-xs font-mono">
              +{project.technologies.length - 6} more
            </span>
          )}
        </div>

        {/* Interactive Mini Architecture Visualization Preview */}
        <div className="mt-6 p-4 bg-slate-50/80 group-hover:bg-slate-50 border border-slate-200/70 rounded-2xl transition-colors">
          <div className="flex items-center justify-between text-[11px] font-mono text-slate-500 mb-2">
            <span className="flex items-center gap-1.5 font-semibold text-slate-700">
              <Activity className="w-3.5 h-3.5 text-blue-600" /> Topology Flow
            </span>
            <span className="text-[10px] text-blue-600 font-semibold group-hover:underline">
              Interactive Diagram
            </span>
          </div>

          <div className="flex items-center gap-2 overflow-x-auto pb-1 text-xs font-medium text-slate-700 no-scrollbar">
            {project.architectureFlow.nodes.slice(0, 4).map((node, idx) => (
              <React.Fragment key={node.id}>
                <span className="px-2.5 py-1 bg-white border border-slate-200/90 rounded-lg shrink-0 text-[11px] font-mono group-hover:border-blue-200">
                  {node.label}
                </span>
                {idx < Math.min(project.architectureFlow.nodes.length, 4) - 1 && (
                  <ArrowRight className="w-3 h-3 text-slate-400 shrink-0 group-hover:translate-x-0.5 group-hover:text-blue-500 transition-transform" />
                )}
              </React.Fragment>
            ))}
          </div>
        </div>
      </div>

      {/* Footer Explore Button with Spring Physics */}
      <div className="relative z-10 mt-8 pt-4 border-t border-slate-100 flex items-center justify-between text-sm font-semibold text-blue-600 group-hover:text-blue-700">
        <span>Explore Case Study & Architecture</span>
        <motion.span
          className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-blue-50 group-hover:bg-blue-600 text-blue-600 group-hover:text-white transition-colors"
          whileHover={{ x: 4 }}
          transition={{ type: 'spring', stiffness: 600, damping: 25 }}
        >
          <ArrowRight className="w-4 h-4" />
        </motion.span>
      </div>
    </motion.div>
  );
};
