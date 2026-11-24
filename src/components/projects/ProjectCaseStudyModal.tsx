import React, { useState, useEffect } from 'react';
import type { Project } from '../../types';
import { Modal } from '../ui/Modal';
import { Badge } from '../ui/Badge';
import { TestAutomationSimulator, MultiTenantInheritanceSimulator, VideoAtlasSimulator } from './LiveSimulators';
import { Cpu, CheckCircle2 } from 'lucide-react';

interface ProjectCaseStudyModalProps {
  project: Project | null;
  isOpen: boolean;
  onClose: () => void;
}

export const ProjectCaseStudyModal: React.FC<ProjectCaseStudyModalProps> = ({
  project: incomingProject,
  isOpen,
  onClose,
}) => {
  // Retain cached project so AnimatePresence can gracefully run the exit transition on close
  const [cachedProject, setCachedProject] = useState<Project | null>(incomingProject);

  useEffect(() => {
    if (incomingProject) {
      setCachedProject(incomingProject);
    }
  }, [incomingProject]);

  const project = incomingProject || cachedProject;
  if (!project) return null;

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={project.title}
      subtitle={`${project.subtitle} • ${project.category}`}
      maxWidth="6xl"
    >
      <div className="space-y-12 py-2">
        {/* Overview Header Banner */}
        <div className="bg-slate-900 text-white rounded-2xl p-6 sm:p-8 border border-slate-800 shadow-xl relative overflow-hidden bg-tech-dots">
          <div className="absolute top-0 right-0 p-8 opacity-10 pointer-events-none">
            <Cpu className="w-48 h-48 text-blue-500" />
          </div>

          <div className="relative z-10 space-y-4 max-w-3xl">
            <Badge variant="blue" size="md" dot>
              {project.category}
            </Badge>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
              {project.tagline}
            </h2>
            <p className="text-slate-300 text-sm leading-relaxed">
              {project.fullDescription}
            </p>

            <div className="flex flex-wrap gap-2 pt-3">
              {project.technologies.map((tech) => (
                <span key={tech} className="px-2.5 py-1 bg-slate-800 border border-slate-700 rounded-lg text-xs font-mono text-blue-300">
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* 1. THE PROBLEM */}
        <div className="space-y-4">
          <h3 className="text-xs font-bold tracking-wider text-blue-600 uppercase flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-blue-600" />
            01. The Problem
          </h3>
          <h4 className="text-xl font-bold text-slate-900">Domain Bottlenecks & Architectural Gaps</h4>
          <p className="text-sm text-slate-600 leading-relaxed bg-slate-50 p-6 rounded-2xl border border-slate-200/80">
            {project.problemStatement}
          </p>
        </div>

        {/* 2. SYSTEM ARCHITECTURE & INTERACTIVE VISUALIZATION */}
        <div className="space-y-6">
          <h3 className="text-xs font-bold tracking-wider text-blue-600 uppercase flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-blue-600" />
            02. System Architecture & Topology
          </h3>

          <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-xs space-y-6">
            <p className="text-sm text-slate-700 leading-relaxed">
              {project.systemArchitectureDoc}
            </p>

            {/* Architecture Node Flow Diagram */}
            <div className="pt-4 border-t border-slate-100">
              <h5 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-4">Architecture Data Flow</h5>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                {project.architectureFlow.nodes.map((node, idx) => (
                  <div
                    key={node.id}
                    className="p-4 bg-slate-50 border border-slate-200 rounded-xl relative hover:border-blue-300 transition-colors"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-mono text-slate-400 font-semibold">0{idx + 1}</span>
                      <span
                        className={`text-[10px] font-semibold px-2 py-0.5 rounded-full capitalize ${
                          node.type === 'ai'
                            ? 'bg-blue-100 text-blue-700'
                            : node.type === 'engine'
                            ? 'bg-purple-100 text-purple-700'
                            : 'bg-slate-200 text-slate-700'
                        }`}
                      >
                        {node.type || 'node'}
                      </span>
                    </div>
                    <h6 className="font-bold text-slate-900 text-sm mt-2">{node.label}</h6>
                    {node.sublabel && <p className="text-xs text-slate-500 mt-0.5">{node.sublabel}</p>}
                  </div>
                ))}
              </div>
            </div>

            {/* Live Interactive Simulator Component */}
            {project.liveSimType === 'test-auto' && (
              <div className="pt-4">
                <h5 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3">Live Interactive Repair Agent Simulation</h5>
                <TestAutomationSimulator />
              </div>
            )}

            {project.liveSimType === 'videoatlas' && (
              <div className="pt-4">
                <h5 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3">Live Interactive Multimodal Video RAG & Ingestion Simulator</h5>
                <VideoAtlasSimulator />
              </div>
            )}

            {project.liveSimType === 'erp' && (
              <div className="pt-4">
                <h5 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3">Live Interactive Hierarchy Scope Simulator</h5>
                <MultiTenantInheritanceSimulator />
              </div>
            )}
          </div>
        </div>

        {/* 3. MY ENGINEERING APPROACH */}
        <div className="space-y-4">
          <h3 className="text-xs font-bold tracking-wider text-blue-600 uppercase flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-blue-600" />
            03. My Engineering Approach
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {project.engineeringApproach.map((approach, idx) => (
              <div key={idx} className="p-5 bg-white border border-slate-200 rounded-2xl flex items-start gap-3 shadow-xs">
                <div className="w-6 h-6 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center shrink-0 mt-0.5 font-bold text-xs">
                  {idx + 1}
                </div>
                <p className="text-xs text-slate-700 leading-relaxed font-medium">{approach}</p>
              </div>
            ))}
          </div>
        </div>

        {/* 4. TECHNICAL CHALLENGES & SOLUTIONS */}
        <div className="space-y-4">
          <h3 className="text-xs font-bold tracking-wider text-blue-600 uppercase flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-blue-600" />
            04. Technical Challenges & Solutions
          </h3>
          <div className="space-y-4">
            {project.technicalChallenges.map((tc, idx) => (
              <div key={idx} className="p-6 bg-slate-50 border border-slate-200/90 rounded-2xl space-y-3">
                <div className="flex items-center gap-2 font-bold text-slate-900 text-sm">
                  <span className="px-2 py-0.5 bg-rose-100 text-rose-700 text-xs rounded-md">Challenge {idx + 1}</span>
                  <span>{tc.challenge}</span>
                </div>
                <div className="flex items-start gap-2 text-xs text-slate-700 bg-white p-4 rounded-xl border border-slate-200/80 leading-relaxed">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-emerald-700">Engineering Solution: </span>
                    {tc.solution}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 5. KEY ENGINEERING DECISIONS */}
        <div className="space-y-4">
          <h3 className="text-xs font-bold tracking-wider text-blue-600 uppercase flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-blue-600" />
            05. Key Engineering Trade-off Decisions
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {project.keyDecisions.map((kd, idx) => (
              <div key={idx} className="p-6 bg-white border border-slate-200 rounded-2xl space-y-3 shadow-xs">
                <h4 className="font-bold text-slate-900 text-base">{kd.title}</h4>
                <div className="text-xs space-y-2">
                  <p><span className="font-semibold text-slate-500">Context:</span> {kd.context}</p>
                  <p className="text-blue-700 font-semibold"><span className="text-slate-500 font-normal">Decision:</span> {kd.decision}</p>
                  <p className="text-slate-600"><span className="font-semibold text-slate-500">Rationale:</span> {kd.rationale}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 6. IMPACT & METRICS */}
        <div className="space-y-4 pt-4 border-t border-slate-200">
          <h3 className="text-xs font-bold tracking-wider text-blue-600 uppercase flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-blue-600" />
            06. Measured Engineering Impact
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {project.impactMetrics.map((m, idx) => (
              <div key={idx} className="p-5 bg-blue-50/50 border border-blue-100 rounded-2xl text-center">
                <span className="text-3xl font-extrabold text-blue-600 tracking-tight">{m.value}</span>
                <p className="text-xs font-medium text-slate-600 mt-1">{m.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Modal>
  );
};
