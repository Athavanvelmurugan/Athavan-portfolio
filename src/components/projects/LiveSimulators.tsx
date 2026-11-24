import React, { useState } from 'react';
import { AlertTriangle, CheckCircle2, RefreshCw, Sparkles, Terminal, Layers, Video, BookOpen, Clock, Play } from 'lucide-react';

// Simulator 1: Self-Healing Test Simulator
export const TestAutomationSimulator: React.FC = () => {
  const [step, setStep] = useState<number>(0);
  const [isRunning, setIsRunning] = useState<boolean>(false);

  const steps = [
    { label: 'TEST EXECUTION', status: 'normal', text: 'Running Playwright BDD spec TC-849...' },
    { label: 'TEST FAILED', status: 'error', text: 'Locator Error: button#submit-order not found in DOM' },
    { label: 'Analyzing failure...', status: 'working', text: 'AST Tree-sitter inspecting dynamic DOM delta...' },
    { label: 'Retrieving historical fixes...', status: 'working', text: 'GraphRAG querying vector index for selector diff patterns...' },
    { label: 'Generating repair...', status: 'working', text: 'AWS Bedrock synthesizing POM locator fix...' },
    { label: 'PATCH GENERATED', status: 'success', text: 'Patch Applied: page.getByRole("button", { name: "Submit Order" })' },
  ];

  const handleRunSimulation = () => {
    if (isRunning) return;
    setIsRunning(true);
    setStep(1);

    let current = 1;
    const interval = setInterval(() => {
      current += 1;
      if (current < steps.length) {
        setStep(current);
      } else {
        clearInterval(interval);
        setIsRunning(false);
      }
    }, 1200);
  };

  const currentStep = steps[step];

  return (
    <div className="bg-slate-950 text-slate-100 rounded-2xl p-5 border border-slate-800 font-mono text-xs shadow-inner">
      <div className="flex items-center justify-between border-b border-slate-800 pb-3 mb-3">
        <div className="flex items-center gap-2">
          <Terminal className="w-4 h-4 text-blue-400" />
          <span className="font-bold text-slate-200">Self-Healing Execution Agent</span>
        </div>
        <button
          onClick={handleRunSimulation}
          disabled={isRunning}
          className="flex items-center gap-1.5 px-3 py-1 bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-white font-sans text-xs font-semibold rounded-lg transition-colors cursor-pointer"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${isRunning ? 'animate-spin' : ''}`} />
          {isRunning ? 'Healing...' : 'Simulate Repair'}
        </button>
      </div>

      {/* State Progress Bar */}
      <div className="grid grid-cols-5 gap-1.5 mb-4">
        {steps.slice(1).map((s, idx) => {
          const stepIndex = idx + 1;
          const isActive = step >= stepIndex;
          const isCurrent = step === stepIndex;
          return (
            <div
              key={idx}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                isCurrent
                  ? s.status === 'error'
                    ? 'bg-rose-500 shadow-sm shadow-rose-500'
                    : s.status === 'success'
                    ? 'bg-emerald-400 shadow-sm shadow-emerald-400'
                    : 'bg-blue-400 animate-pulse'
                  : isActive
                  ? 'bg-blue-600'
                  : 'bg-slate-800'
              }`}
            />
          );
        })}
      </div>

      {/* State Message Display */}
      <div className="min-h-[70px] bg-slate-900 p-3.5 rounded-xl border border-slate-800 flex flex-col justify-center">
        <div className="flex items-center gap-2 mb-1">
          {currentStep.status === 'error' && <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0" />}
          {currentStep.status === 'working' && <Sparkles className="w-4 h-4 text-blue-400 animate-spin shrink-0" />}
          {currentStep.status === 'success' && <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />}
          {currentStep.status === 'normal' && <Terminal className="w-4 h-4 text-slate-400 shrink-0" />}

          <span
            className={`font-bold tracking-wide uppercase ${
              currentStep.status === 'error'
                ? 'text-rose-400'
                : currentStep.status === 'success'
                ? 'text-emerald-400'
                : currentStep.status === 'working'
                ? 'text-blue-300'
                : 'text-slate-300'
            }`}
          >
            {currentStep.label}
          </span>
        </div>
        <p className="text-[11px] text-slate-400 pl-6 leading-relaxed font-sans">{currentStep.text}</p>
      </div>
    </div>
  );
};

// Simulator 2: Multi-Tenant Config Inheritance Simulator
export const MultiTenantInheritanceSimulator: React.FC = () => {
  const [selectedScope, setSelectedScope] = useState<'institute' | 'division' | 'section'>('section');

  const configs = {
    institute: {
      name: 'Global Institute Default',
      mfaRequired: true,
      gradingScale: '10-Point GPA',
      passPercentage: '40%',
      admissionsAI: 'Enabled',
    },
    division: {
      name: 'Engineering Division Override',
      mfaRequired: true,
      gradingScale: '10-Point GPA (Inherited)',
      passPercentage: '50% (Division Override)',
      admissionsAI: 'Enabled (Inherited)',
    },
    section: {
      name: 'Computer Science Section A Custom',
      mfaRequired: true,
      gradingScale: '10-Point GPA (Inherited)',
      passPercentage: '50% (Inherited)',
      admissionsAI: 'Strict Auto-Triage (Section Customization)',
    },
  };

  const activeConfig = configs[selectedScope];

  return (
    <div className="bg-slate-50 border border-slate-200 rounded-2xl p-5 text-xs text-slate-800">
      <div className="flex items-center justify-between border-b border-slate-200 pb-3 mb-3">
        <span className="font-bold text-slate-900 flex items-center gap-1.5">
          <Layers className="w-4 h-4 text-blue-600" /> Dynamic Inheritance Inspector
        </span>
        <span className="text-[10px] text-blue-600 bg-blue-100 font-semibold px-2 py-0.5 rounded-full">
          Hierarchical Precedence
        </span>
      </div>

      {/* Scope Selector Nodes */}
      <div className="flex items-center justify-between gap-1 mb-4">
        {(['institute', 'division', 'section'] as const).map((scope) => (
          <button
            key={scope}
            onClick={() => setSelectedScope(scope)}
            className={`flex-1 py-1.5 px-2 text-center rounded-xl font-medium capitalize transition-all cursor-pointer ${
              selectedScope === scope
                ? 'bg-blue-600 text-white font-bold shadow-xs'
                : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-100'
            }`}
          >
            {scope}
          </button>
        ))}
      </div>

      {/* Active Config Cascade */}
      <div className="bg-white p-3.5 rounded-xl border border-slate-200/90 space-y-2">
        <div className="font-bold text-slate-900 text-sm">{activeConfig.name}</div>
        <div className="grid grid-cols-2 gap-2 text-[11px] pt-1">
          <div className="p-2 bg-slate-50 rounded-lg border border-slate-100">
            <span className="text-slate-500 block">Passing Criteria:</span>
            <span className="font-semibold text-slate-800">{activeConfig.passPercentage}</span>
          </div>
          <div className="p-2 bg-slate-50 rounded-lg border border-slate-100">
            <span className="text-slate-500 block">AI Admission Workflow:</span>
            <span className="font-semibold text-blue-600">{activeConfig.admissionsAI}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

// Simulator 3: VideoAtlas Multimodal Intelligence & Grounded RAG Simulator
export const VideoAtlasSimulator: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'rag' | 'ebook'>('rag');
  const [isProcessing, setIsProcessing] = useState(false);
  const [pipelineStep, setPipelineStep] = useState(0);

  const pipelineStages = [
    { label: 'INGESTION', desc: 'yt-dlp streaming audio & video metadata...' },
    { label: 'WHISPER ASR', desc: 'Transcribing 48kHz audio into timestamped segments...' },
    { label: 'CHUNKING & EMBEDDING', desc: 'Semantic boundary chunking + 1536d vector generation...' },
    { label: 'PGVECTOR INDEXING', desc: 'HNSW vector indexing in PostgreSQL (< 45ms lookup)...' },
    { label: 'GROUNDED RAG', desc: 'LangChain retrieval with verbatim second-level timestamp citations!' },
  ];

  const handleSimulate = () => {
    if (isProcessing) return;
    setIsProcessing(true);
    setPipelineStep(1);

    let current = 1;
    const interval = setInterval(() => {
      current += 1;
      if (current < pipelineStages.length) {
        setPipelineStep(current);
      } else {
        clearInterval(interval);
        setIsProcessing(false);
      }
    }, 900);
  };

  return (
    <div className="bg-slate-950 text-slate-100 rounded-2xl p-5 border border-slate-800 font-mono text-xs shadow-inner">
      <div className="flex items-center justify-between border-b border-slate-800 pb-3 mb-3">
        <div className="flex items-center gap-2">
          <Video className="w-4 h-4 text-blue-400" />
          <span className="font-bold text-slate-200">VideoAtlas Multimodal Intelligence Engine</span>
        </div>
        <button
          onClick={handleSimulate}
          disabled={isProcessing}
          className="flex items-center gap-1.5 px-3 py-1 bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-white font-sans text-xs font-semibold rounded-lg transition-colors cursor-pointer"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${isProcessing ? 'animate-spin' : ''}`} />
          {isProcessing ? 'Processing Video...' : 'Simulate Pipeline'}
        </button>
      </div>

      {/* Simulator Mode Tabs */}
      <div className="flex items-center gap-2 mb-4">
        <button
          onClick={() => setActiveTab('rag')}
          className={`flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-medium cursor-pointer transition-colors ${
            activeTab === 'rag' ? 'bg-blue-600/30 text-blue-300 border border-blue-500/40' : 'bg-slate-900 text-slate-400 hover:bg-slate-800'
          }`}
        >
          <Sparkles className="w-3.5 h-3.5" />
          Grounded RAG & Timestamp Citations
        </button>
        <button
          onClick={() => setActiveTab('ebook')}
          className={`flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-medium cursor-pointer transition-colors ${
            activeTab === 'ebook' ? 'bg-blue-600/30 text-blue-300 border border-blue-500/40' : 'bg-slate-900 text-slate-400 hover:bg-slate-800'
          }`}
        >
          <BookOpen className="w-3.5 h-3.5" />
          Video-to-Book Publishing Engine
        </button>
      </div>

      {/* Live Pipeline State Bar */}
      {isProcessing && (
        <div className="mb-4 p-3 bg-slate-900 rounded-xl border border-slate-800">
          <div className="flex items-center gap-2 text-blue-400 font-bold mb-1">
            <span className="w-2 h-2 rounded-full bg-blue-500 animate-ping" />
            <span>STAGE 0{pipelineStep + 1}: {pipelineStages[pipelineStep]?.label}</span>
          </div>
          <p className="text-[11px] text-slate-400 pl-4 font-sans">{pipelineStages[pipelineStep]?.desc}</p>
        </div>
      )}

      {/* Tab 1: Grounded RAG Query Preview */}
      {activeTab === 'rag' && (
        <div className="bg-slate-900 p-4 rounded-xl border border-slate-800 space-y-3 font-sans">
          <div className="flex items-start gap-2 text-xs">
            <span className="px-2 py-0.5 rounded bg-blue-900/60 text-blue-300 font-mono font-bold">USER QUERY:</span>
            <span className="text-slate-200">"How does HNSW vector indexing accelerate query retrieval in pgvector?"</span>
          </div>

          <div className="bg-slate-950 p-3.5 rounded-lg border border-slate-800/80 space-y-2">
            <div className="flex items-center justify-between text-[11px]">
              <span className="text-emerald-400 font-bold flex items-center gap-1 font-mono">
                <CheckCircle2 className="w-3.5 h-3.5" /> GROUNDED RAG ANSWER
              </span>
              <span className="text-slate-500 font-mono text-[10px]">Latency: 38ms • pgvector HNSW</span>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              HNSW (Hierarchical Navigable Small World) structures vectors into multi-layer proximity graphs. Instead of brute-force sequential scanning across 1536 dimensions, search starts at the sparsest top layer and zooms in, achieving logarithmic time complexity during nearest neighbor search.
            </p>
            {/* Clickable Grounded Timestamp Citation */}
            <div className="flex items-center gap-2 pt-1 border-t border-slate-800/60 font-mono text-[11px]">
              <span className="text-slate-500">Cited Video Segment:</span>
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-blue-600/20 text-blue-300 border border-blue-500/30 cursor-pointer hover:bg-blue-600/40 transition-colors">
                <Clock className="w-3 h-3 text-blue-400" /> 04:22 - 04:58
                <Play className="w-2.5 h-2.5 ml-0.5 fill-current" />
              </span>
              <span className="text-slate-500 text-[10px]">(Jump directly to playback)</span>
            </div>
          </div>
        </div>
      )}

      {/* Tab 2: Video-to-Book Publishing Preview */}
      {activeTab === 'ebook' && (
        <div className="bg-slate-900 p-4 rounded-xl border border-slate-800 space-y-3 font-sans">
          <div className="flex items-center justify-between text-xs">
            <span className="font-bold text-slate-200 flex items-center gap-1.5 font-mono">
              <BookOpen className="w-3.5 h-3.5 text-blue-400" /> Automated Video-to-Book Output
            </span>
            <span className="text-[10px] text-emerald-400 bg-emerald-950/60 border border-emerald-800/60 px-2 py-0.5 rounded-full font-mono">
              PDF Generated in 7.4s
            </span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-[11px] font-mono">
            <div className="p-2.5 bg-slate-950 rounded-lg border border-slate-800">
              <span className="text-slate-500 block text-[10px]">Multilingual Reshaping:</span>
              <span className="text-slate-200 font-semibold">Tamil, Hindi & English</span>
            </div>
            <div className="p-2.5 bg-slate-950 rounded-lg border border-slate-800">
              <span className="text-slate-500 block text-[10px]">Formatting Engine:</span>
              <span className="text-slate-200 font-semibold">ReportLab + PyMuPDF</span>
            </div>
            <div className="p-2.5 bg-slate-950 rounded-lg border border-slate-800">
              <span className="text-slate-500 block text-[10px]">Extracted Syntax:</span>
              <span className="text-blue-400 font-semibold">Syntax Highlighted Code</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
