import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Brain, Bot, Database, Server, Sparkles, Activity } from 'lucide-react';

export const HeroArchitecture: React.FC = () => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left - rect.width / 2) / 25;
    const y = (e.clientY - rect.top - rect.height / 2) / 25;
    setMousePos({ x, y });
  };

  const handleMouseLeave = () => {
    setMousePos({ x: 0, y: 0 });
  };

  // Positions relative to SVG canvas (500x420)
  const nodes = [
    { id: 'ai', label: 'AI CORE', sub: 'LLMs & Foundation Models', x: 250, y: 50, icon: Sparkles, color: 'bg-blue-600 text-white' },
    { id: 'rag', label: 'RAG PIPELINE', sub: 'Vector & Context Retrieval', x: 120, y: 160, icon: Brain, color: 'bg-blue-50 text-blue-700 border-blue-200' },
    { id: 'agents', label: 'AGENTS / MCP', sub: 'Autonomous Workflows', x: 380, y: 160, icon: Bot, color: 'bg-blue-50 text-blue-700 border-blue-200' },
    { id: 'backend', label: 'BACKEND PLATFORM', sub: 'FastAPI & Microservices', x: 250, y: 270, icon: Server, color: 'bg-slate-900 text-white' },
    { id: 'data', label: 'DATA LAYER', sub: 'PostgreSQL & Cache', x: 250, y: 370, icon: Database, color: 'bg-slate-50 text-slate-800 border-slate-300' },
  ];

  const connections = [
    { from: 'ai', to: 'rag', id: 'ai-rag' },
    { from: 'ai', to: 'agents', id: 'ai-agents' },
    { from: 'rag', to: 'backend', id: 'rag-backend' },
    { from: 'agents', to: 'backend', id: 'agents-backend' },
    { from: 'backend', to: 'data', id: 'backend-data' },
  ];

  const getNodeCoords = (id: string) => {
    const node = nodes.find((n) => n.id === id);
    return node ? { x: node.x, y: node.y } : { x: 0, y: 0 };
  };

  return (
    <motion.div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.8, delay: 0.5 }}
      className="relative w-full max-w-lg mx-auto bg-slate-50/70 border border-slate-200/90 rounded-3xl p-6 sm:p-8 shadow-xl shadow-blue-500/5 backdrop-blur-xs overflow-hidden bg-tech-grid"
    >
      {/* Background ambient glow */}
      <div className="absolute -top-24 -right-24 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />

      {/* Header status bar */}
      <div className="flex items-center justify-between pb-4 mb-2 border-b border-slate-200/70 text-xs font-mono text-slate-500">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
          <span className="font-semibold text-slate-700">SYSTEM ARCHITECTURE</span>
        </div>
        <span className="text-[11px] text-blue-600 font-semibold bg-blue-50 px-2 py-0.5 rounded-full border border-blue-100">
          LIVE TELEMETRY
        </span>
      </div>

      {/* SVG Canvas for Connections & Signal Animation */}
      <div className="relative w-full aspect-4/3 sm:aspect-5/4">
        <svg className="absolute inset-0 w-full h-full" viewBox="0 0 500 420" fill="none">
          <defs>
            <linearGradient id="blueGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#2563eb" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#60a5fa" stopOpacity="0.4" />
            </linearGradient>
          </defs>

          {/* Connection Lines */}
          {connections.map((c) => {
            const start = getNodeCoords(c.from);
            const end = getNodeCoords(c.to);
            return (
              <g key={c.id}>
                {/* Background line */}
                <line
                  x1={start.x}
                  y1={start.y}
                  x2={end.x}
                  y2={end.y}
                  stroke="#cbd5e1"
                  strokeWidth="2"
                  strokeDasharray="4 4"
                />
                {/* Active line path */}
                <motion.line
                  x1={start.x}
                  y1={start.y}
                  x2={end.x}
                  y2={end.y}
                  stroke="url(#blueGradient)"
                  strokeWidth="2.5"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 1.2, delay: 0.6 }}
                />
              </g>
            );
          })}

          {/* Animated Signal Pulses */}
          {connections.map((c, i) => {
            const start = getNodeCoords(c.from);
            const end = getNodeCoords(c.to);
            return (
              <motion.circle
                key={`pulse-${c.id}`}
                r="4"
                fill="#2563eb"
                initial={{ cx: start.x, cy: start.y, opacity: 0 }}
                animate={{
                  cx: [start.x, end.x],
                  cy: [start.y, end.y],
                  opacity: [0, 1, 1, 0],
                }}
                transition={{
                  duration: 2.2,
                  repeat: Infinity,
                  ease: 'easeInOut',
                  delay: i * 0.45,
                }}
              />
            );
          })}
        </svg>

        {/* Render Interactive Nodes */}
        {nodes.map((node) => {
          const Icon = node.icon;
          return (
            <motion.div
              key={node.id}
              animate={{
                x: mousePos.x * (node.id === 'ai' ? 1.5 : 1),
                y: mousePos.y * (node.id === 'ai' ? 1.5 : 1),
              }}
              transition={{ type: 'spring', stiffness: 200, damping: 20 }}
              style={{
                left: `${(node.x / 500) * 100}%`,
                top: `${(node.y / 420) * 100}%`,
              }}
              className="absolute -translate-x-1/2 -translate-y-1/2 group cursor-pointer"
            >
              <div
                className={`flex items-center gap-2.5 px-3.5 py-2 rounded-2xl border shadow-md transition-all duration-300 group-hover:scale-105 group-hover:shadow-blue-500/20 ${
                  node.id === 'ai'
                    ? 'bg-blue-600 text-white border-blue-500 shadow-blue-600/30'
                    : node.id === 'backend'
                    ? 'bg-slate-900 text-white border-slate-800'
                    : 'bg-white text-slate-800 border-slate-200/90 shadow-slate-200'
                }`}
              >
                <div
                  className={`p-1.5 rounded-xl ${
                    node.id === 'ai'
                      ? 'bg-white/20 text-white'
                      : node.id === 'backend'
                      ? 'bg-slate-800 text-blue-400'
                      : 'bg-blue-50 text-blue-600'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                </div>
                <div className="flex flex-col text-left">
                  <span className="text-xs font-bold tracking-tight whitespace-nowrap">
                    {node.label}
                  </span>
                  <span
                    className={`text-[9px] font-medium whitespace-nowrap ${
                      node.id === 'ai' || node.id === 'backend' ? 'text-slate-300' : 'text-slate-500'
                    }`}
                  >
                    {node.sub}
                  </span>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Footer System Telemetry Status */}
      <div className="mt-2 pt-3 border-t border-slate-200/70 flex items-center justify-between text-[11px] text-slate-500 font-mono">
        <span className="flex items-center gap-1.5">
          <Activity className="w-3.5 h-3.5 text-blue-600" /> Latency: 18ms
        </span>
        <span className="text-slate-600 font-semibold">PostgreSQL • Azure AI • Bedrock</span>
      </div>
    </motion.div>
  );
};
