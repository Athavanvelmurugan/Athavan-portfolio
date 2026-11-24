import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, RotateCcw, Hand } from 'lucide-react';

interface PillData {
  id: string;
  label: string;
  bg: string;
  text: string;
  rotation: number;
}

const ENGINEERING_PRINCIPLES: PillData[] = [
  { id: 'p1', label: 'RAG Grounding & Zero Hallucination', bg: '#cdede3', text: '#0b3b2c', rotation: 4 },
  { id: 'p2', label: 'HIPAA & Multi-Tenant Isolation', bg: '#cfe3f7', text: '#0f2f57', rotation: -5 },
  { id: 'p3', label: 'AST Code Property Graphs', bg: '#e2d9f7', text: '#311b58', rotation: 5 },
  { id: 'p4', label: 'Event-Driven Async Backends', bg: '#f7ebc2', text: '#4e3b07', rotation: -3 },
  { id: 'p5', label: 'Sub-45ms HNSW ANN Search', bg: '#f9d9c9', text: '#542310', rotation: 6 },
  { id: 'p6', label: 'Self-Healing Test Automation', bg: '#dde8d0', text: '#213b0d', rotation: -4 },
  { id: 'p7', label: 'Multimodal Video Ingestion', bg: '#cfe3f7', text: '#0f2f57', rotation: 3 },
  { id: 'p8', label: 'Grounded Timestamp Citations', bg: '#cdede3', text: '#0b3b2c', rotation: -5 },
];

const SPECIALIZATIONS: PillData[] = [
  { id: 's1', label: 'LLM Reasoning & RAG Systems', bg: '#cdede3', text: '#0b3b2c', rotation: 3 },
  { id: 's2', label: 'pgvector High-Density Vectors', bg: '#cfe3f7', text: '#0f2f57', rotation: 6 },
  { id: 's3', label: 'Whisper Multilingual ASR', bg: '#e2d9f7', text: '#311b58', rotation: -6 },
  { id: 's4', label: 'Automated Code Repair Loops', bg: '#f7ebc2', text: '#4e3b07', rotation: -4 },
  { id: 's5', label: 'Hybrid OCR Document Engines', bg: '#f9d9c9', text: '#542310', rotation: 5 },
  { id: 's6', label: 'High-Concurrency FastAPI', bg: '#dde8d0', text: '#213b0d', rotation: -3 },
  { id: 's7', label: 'Prompt Engineering & Context Cache', bg: '#cdede3', text: '#0b3b2c', rotation: 5 },
  { id: 's8', label: 'Video-to-Book Publishing', bg: '#cfe3f7', text: '#0f2f57', rotation: -5 },
  { id: 's9', label: 'GraphRAG Failure Topology', bg: '#f7ebc2', text: '#4e3b07', rotation: 4 },
  { id: 's10', label: 'Enterprise Spring Boot Microservices', bg: '#e2d9f7', text: '#311b58', rotation: -4 },
];

const TOOLS_STACK: PillData[] = [
  { id: 't1', label: 'Python 3.12+', bg: '#cfe3f7', text: '#0f2f57', rotation: -3 },
  { id: 't2', label: 'FastAPI', bg: '#cdede3', text: '#0b3b2c', rotation: 4 },
  { id: 't3', label: 'PostgreSQL & pgvector', bg: '#e2d9f7', text: '#311b58', rotation: -5 },
  { id: 't4', label: 'Azure OpenAI', bg: '#f7ebc2', text: '#4e3b07', rotation: 5 },
  { id: 't5', label: 'AWS Bedrock', bg: '#f9d9c9', text: '#542310', rotation: -4 },
  { id: 't6', label: 'LangChain', bg: '#dde8d0', text: '#213b0d', rotation: 3 },
  { id: 't7', label: 'OpenAI Whisper', bg: '#cdede3', text: '#0b3b2c', rotation: -6 },
  { id: 't8', label: 'Playwright', bg: '#cfe3f7', text: '#0f2f57', rotation: 5 },
  { id: 't9', label: 'Redis Cache', bg: '#f7ebc2', text: '#4e3b07', rotation: -3 },
  { id: 't10', label: 'Celery Queues', bg: '#e2d9f7', text: '#311b58', rotation: 4 },
  { id: 't11', label: 'Next.js 14', bg: '#cdede3', text: '#0b3b2c', rotation: -4 },
  { id: 't12', label: 'ReportLab PDF', bg: '#f9d9c9', text: '#542310', rotation: 5 },
  { id: 't13', label: 'Docker', bg: '#cfe3f7', text: '#0f2f57', rotation: -3 },
  { id: 't14', label: 'Java 8 & Spring Boot', bg: '#dde8d0', text: '#213b0d', rotation: 4 },
];

interface DraggablePillProps {
  pill: PillData;
  resetKey: number;
}

const DraggablePill: React.FC<DraggablePillProps> = ({ pill, resetKey }) => {
  const [isGrabbed, setIsGrabbed] = useState(false);

  return (
    <motion.div
      key={`${pill.id}-${resetKey}`}
      drag
      dragConstraints={{ left: -30, right: 30, top: -25, bottom: 25 }}
      dragElastic={0.25}
      dragTransition={{ bounceStiffness: 500, bounceDamping: 25 }}
      whileHover={{
        scale: 1.07,
        rotate: pill.rotation + 2,
        boxShadow: '0 12px 24px -6px rgba(0,0,0,0.12)',
        zIndex: 20,
      }}
      whileTap={{ scale: 0.95, zIndex: 30 }}
      onDragStart={() => setIsGrabbed(true)}
      onDragEnd={() => setIsGrabbed(false)}
      initial={{ opacity: 0, scale: 0.85, rotate: pill.rotation }}
      animate={{ opacity: 1, scale: 1, rotate: pill.rotation }}
      transition={{
        type: 'spring',
        stiffness: 450,
        damping: 24,
      }}
      className="inline-flex select-none cursor-grab active:cursor-grabbing items-center px-3.5 py-1.5 rounded-full text-xs font-semibold tracking-tight shadow-xs transition-shadow m-1.5 border border-black/5"
      style={{
        backgroundColor: pill.bg,
        color: pill.text,
        transformOrigin: 'center center',
      }}
    >
      <span className="w-1.5 h-1.5 rounded-full mr-1.5 opacity-60" style={{ backgroundColor: pill.text }} />
      {pill.label}
      {isGrabbed && (
        <span className="ml-1.5 text-[10px] opacity-75">✦</span>
      )}
    </motion.div>
  );
};

export const InteractiveStackStage: React.FC = () => {
  const [resetKey, setResetKey] = useState(0);

  const handleReset = () => {
    setResetKey(prev => prev + 1);
  };

  return (
    <div className="bg-slate-100/70 border border-slate-200/90 rounded-3xl p-6 sm:p-8 shadow-xs relative overflow-hidden">
      {/* Background Subtle Grid Texture */}
      <div className="absolute inset-0 bg-tech-dots opacity-40 pointer-events-none" />

      {/* Header & Controls */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-4 mb-8 pb-4 border-b border-slate-200">
        <div className="flex items-center gap-2.5">
          <div className="p-2 bg-blue-100 text-blue-700 rounded-xl">
            <Sparkles className="w-4 h-4" />
          </div>
          <div>
            <h4 className="text-base font-bold text-slate-900 flex items-center gap-2">
              Interactive Physics Stack Stage
              <span className="text-[11px] font-mono px-2 py-0.5 rounded-full bg-blue-50 text-blue-600 border border-blue-200 font-semibold">
                Nudge & Drag
              </span>
            </h4>
            <p className="text-xs text-slate-500 mt-0.5 flex items-center gap-1.5">
              <Hand className="w-3.5 h-3.5 text-slate-400" />
              Hover to nudge with cursor velocity or drag any skill node.
            </p>
          </div>
        </div>

        <button
          onClick={handleReset}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium text-slate-600 bg-white border border-slate-200 hover:bg-slate-50 hover:text-slate-900 shadow-2xs transition-all cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset Positions
        </button>
      </div>

      {/* 3 Physics Stage Columns */}
      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Column 1: How I Engineer */}
        <div className="bg-white/80 backdrop-blur-xs border border-slate-200/80 rounded-2xl p-5 shadow-2xs flex flex-col justify-between">
          <div>
            <div className="mb-4">
              <span className="text-[10px] font-bold tracking-wider text-blue-600 uppercase font-mono">
                01. Engineering Mindset
              </span>
              <h5 className="text-sm font-bold text-slate-900 mt-0.5">
                How I Build Systems
              </h5>
              <p className="text-xs text-slate-500 mt-1">
                Foundational architecture principles applied across production apps.
              </p>
            </div>
            <div className="flex flex-wrap items-center justify-center p-2 min-h-[220px] bg-slate-50/70 rounded-xl border border-dashed border-slate-200">
              <AnimatePresence mode="popLayout">
                {ENGINEERING_PRINCIPLES.map(pill => (
                  <DraggablePill key={pill.id} pill={pill} resetKey={resetKey} />
                ))}
              </AnimatePresence>
            </div>
          </div>
          <div className="text-[10px] font-mono text-slate-400 mt-3 text-center">
            Resting physics active • 8 architecture nodes
          </div>
        </div>

        {/* Column 2: What I Specialize In */}
        <div className="bg-white/80 backdrop-blur-xs border border-slate-200/80 rounded-2xl p-5 shadow-2xs flex flex-col justify-between">
          <div>
            <div className="mb-4">
              <span className="text-[10px] font-bold tracking-wider text-emerald-600 uppercase font-mono">
                02. Core Domain Craft
              </span>
              <h5 className="text-sm font-bold text-slate-900 mt-0.5">
                What I Specialize In
              </h5>
              <p className="text-xs text-slate-500 mt-1">
                Applied AI intelligence, vector retrieval, and microservice pipelines.
              </p>
            </div>
            <div className="flex flex-wrap items-center justify-center p-2 min-h-[220px] bg-slate-50/70 rounded-xl border border-dashed border-slate-200">
              <AnimatePresence mode="popLayout">
                {SPECIALIZATIONS.map(pill => (
                  <DraggablePill key={pill.id} pill={pill} resetKey={resetKey} />
                ))}
              </AnimatePresence>
            </div>
          </div>
          <div className="text-[10px] font-mono text-slate-400 mt-3 text-center">
            10 core AI & backend specializations
          </div>
        </div>

        {/* Column 3: What I Build With */}
        <div className="bg-white/80 backdrop-blur-xs border border-slate-200/80 rounded-2xl p-5 shadow-2xs flex flex-col justify-between">
          <div>
            <div className="mb-4">
              <span className="text-[10px] font-bold tracking-wider text-purple-600 uppercase font-mono">
                03. Technology Stack
              </span>
              <h5 className="text-sm font-bold text-slate-900 mt-0.5">
                What I Build With
              </h5>
              <p className="text-xs text-slate-500 mt-1">
                Tools, frameworks, and datastores shipped in enterprise environments.
              </p>
            </div>
            <div className="flex flex-wrap items-center justify-center p-2 min-h-[220px] bg-slate-50/70 rounded-xl border border-dashed border-slate-200">
              <AnimatePresence mode="popLayout">
                {TOOLS_STACK.map(pill => (
                  <DraggablePill key={pill.id} pill={pill} resetKey={resetKey} />
                ))}
              </AnimatePresence>
            </div>
          </div>
          <div className="text-[10px] font-mono text-slate-400 mt-3 text-center">
            14 production tools • Drag to interact
          </div>
        </div>
      </div>
    </div>
  );
};