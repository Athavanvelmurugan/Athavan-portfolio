import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AlertTriangle, CheckCircle2, RefreshCw, Sparkles, Terminal, ShieldCheck, Video, BookOpen, Clock, Play, Brain, ChevronDown, ChevronUp, Zap } from 'lucide-react';

// AI Reasoning Trace Component
export interface ReasoningStep {
  title: string;
  detail: string;
  durationMs: number;
  status: 'done' | 'active' | 'pending';
}

export const AiReasoningTrace: React.FC<{
  steps: ReasoningStep[];
  totalTime: string;
  defaultOpen?: boolean;
}> = ({ steps, totalTime, defaultOpen = false }) => {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  return (
    <div className="bg-slate-900/90 border border-slate-800 rounded-xl overflow-hidden font-sans my-2.5">
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
        className="w-full min-h-[44px] flex items-center justify-between gap-2 p-2.5 sm:px-3 text-left hover:bg-slate-800/50 transition-colors cursor-pointer"
      >
        <div className="flex items-center gap-2 min-w-0">
          <div className="w-5 h-5 rounded-lg bg-purple-500/20 text-purple-400 flex items-center justify-center shrink-0">
            <Brain className="w-3.5 h-3.5" />
          </div>
          <div className="flex flex-wrap items-center gap-2 min-w-0">
            <span className="text-xs font-semibold text-slate-200">
              AI Chain-of-Thought Reasoning Trace
            </span>
            <span className="text-xs font-mono font-medium px-2 py-0.5 rounded-full bg-purple-900/50 text-purple-300 border border-purple-700/40 whitespace-nowrap shrink-0">
              {totalTime}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-1.5 text-xs text-slate-400 shrink-0">
          <span className="text-xs font-mono hidden sm:inline">
            {isOpen ? 'Collapse' : `${steps.length} steps`}
          </span>
          {isOpen ? <ChevronUp className="w-4 h-4 shrink-0" /> : <ChevronDown className="w-4 h-4 shrink-0" />}
        </div>
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 500, damping: 30 }}
            className="overflow-hidden border-t border-slate-800/80 bg-slate-950/70 p-3"
          >
            <div className="space-y-2 relative before:absolute before:left-[11px] before:top-2 before:bottom-2 before:w-[1px] before:bg-slate-800">
              {steps.map((s, idx) => (
                <div key={idx} className="relative flex items-start gap-2.5 pl-0.5 text-xs">
                  <div className="w-5 h-5 rounded-full bg-slate-900 border border-slate-700 flex items-center justify-center shrink-0 z-10">
                    {s.status === 'done' ? (
                      <CheckCircle2 className="w-3 h-3 text-emerald-400 shrink-0" />
                    ) : (
                      <Zap className="w-3 h-3 text-blue-400 shrink-0" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="font-semibold text-slate-200 text-xs">
                        {s.title}
                      </span>
                      <span className="font-mono text-xs text-slate-500 shrink-0">
                        +{s.durationMs}ms
                      </span>
                    </div>
                    <p className="text-xs text-slate-400 font-sans leading-snug mt-0.5">
                      {s.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

// Simulator 1: Self-Healing Test Simulator
export const TestAutomationSimulator: React.FC = () => {
  const [step, setStep] = useState<number>(0);
  const [isRunning, setIsRunning] = useState<boolean>(false);
  const intervalRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (intervalRef.current !== null) {
        window.clearInterval(intervalRef.current);
      }
    };
  }, []);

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
    if (intervalRef.current !== null) {
      window.clearInterval(intervalRef.current);
    }
    setIsRunning(true);
    setStep(1);

    let current = 1;
    intervalRef.current = window.setInterval(() => {
      current += 1;
      if (current < steps.length) {
        setStep(current);
      } else {
        if (intervalRef.current !== null) {
          window.clearInterval(intervalRef.current);
          intervalRef.current = null;
        }
        setIsRunning(false);
      }
    }, 1000);
  };

  const currentStep = steps[step];

  return (
    <div className="bg-slate-950 text-slate-100 rounded-2xl p-4 sm:p-5 border border-slate-800 font-mono text-xs shadow-inner">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-3 mb-3">
        <div className="flex items-center gap-2 min-w-0">
          <Terminal className="w-4 h-4 text-blue-400 shrink-0" />
          <span className="font-bold text-slate-200">Self-Healing Execution Agent</span>
        </div>
        <button
          type="button"
          onClick={handleRunSimulation}
          disabled={isRunning}
          className="min-h-[44px] inline-flex items-center justify-center gap-1.5 px-3.5 py-2 bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-white font-sans text-xs font-semibold rounded-lg transition-colors cursor-pointer shrink-0"
        >
          <RefreshCw className={`w-3.5 h-3.5 shrink-0 ${isRunning ? 'animate-spin' : ''}`} />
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
        <p className="text-xs text-slate-400 pl-6 leading-relaxed font-sans">{currentStep.text}</p>
      </div>

      {/* AI Reasoning Trace for Self-Healing Loop */}
      <AiReasoningTrace
        key={step >= 4 ? 'trace-open' : 'trace-closed'}
        defaultOpen={step >= 4}
        totalTime="425ms"
        steps={[
          { title: 'DOM Mutation Delta Detection', detail: 'Playwright reported element #submit-order missing from active DOM tree', durationMs: 40, status: 'done' },
          { title: 'AST Tree-sitter Code Analysis', detail: 'Parsed page object model (POM) and located obsolete selector reference', durationMs: 110, status: 'done' },
          { title: 'GraphRAG Failure Topology Lookup', detail: 'Traversed past selector patches and semantic button hierarchies', durationMs: 95, status: 'done' },
          { title: 'AWS Bedrock Fix Synthesis', detail: 'Claude 3.5 synthesized resilient accessible locator getByRole("button", { name: "Submit Order" })', durationMs: 180, status: 'done' },
        ]}
      />
    </div>
  );
};

// Simulator 2: Multi-Tenant Clinical OCR & Grounded RAG Simulator
export const ClinicalRagSimulator: React.FC = () => {
  const [selectedTenant, setSelectedTenant] = useState<'apollo' | 'kauvery'>('apollo');

  const tenants = {
    apollo: {
      hospital: 'Apollo Diagnostics (Schema: tenant_apollo)',
      ocrEngine: 'Azure AI (96.4% conf.) -> Normalized',
      biomarker: 'HbA1c: 7.4% (Prev: 6.8% • +0.6% 6-mo trend)',
      summary: 'Elevated glycemic drift across 3 lab visits; cite Lab #402 (12 Jun 2026).',
      cacheState: 'Semantic Cache HIT (18ms)',
    },
    kauvery: {
      hospital: 'Kauvery Specialty Care (Schema: tenant_kauvery)',
      ocrEngine: 'Azure AI (81% conf.) -> PaddleOCR Fallback (99.2%)',
      biomarker: 'LDL Cholesterol: 142 mg/dL (Ref < 100 mg/dL)',
      summary: 'Scanned lipid panel restored via bounding-box parser; cite Lab #819 (02 Jul 2026).',
      cacheState: 'Invalidated on New Lab -> Re-indexed',
    },
  };

  const active = tenants[selectedTenant];

  return (
    <div className="bg-slate-950 text-slate-100 rounded-2xl p-4 sm:p-5 border border-slate-800 text-xs font-mono shadow-inner space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800 pb-3">
        <span className="font-bold text-slate-200 flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
          Multi-Tenant Clinical OCR & RAG Inspector
        </span>
        <span className="text-xs text-emerald-300 bg-emerald-950/80 border border-emerald-800/60 font-semibold px-2.5 py-1 rounded-full self-start sm:self-auto whitespace-nowrap">
          Schema-per-Tenant Isolated
        </span>
      </div>

      {/* Tenant Switcher */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
        {(['apollo', 'kauvery'] as const).map((key) => (
          <button
            key={key}
            type="button"
            onClick={() => setSelectedTenant(key)}
            className={`min-h-[44px] py-2 px-3 text-left rounded-xl font-sans text-xs font-semibold transition-all cursor-pointer border ${
              selectedTenant === key
                ? 'bg-blue-600 text-white border-blue-500 shadow-xs'
                : 'bg-slate-900 text-slate-300 border-slate-800 hover:bg-slate-800'
            }`}
          >
            {tenants[key].hospital}
          </button>
        ))}
      </div>

      {/* Active Tenant Extraction & RAG Output */}
      <div className="bg-slate-900 p-4 rounded-xl border border-slate-800 space-y-3 font-sans">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
          <div className="p-3 bg-slate-950 rounded-lg border border-slate-800">
            <span className="text-slate-400 block mb-1">Hybrid OCR Route</span>
            <span className="font-semibold text-blue-300">{active.ocrEngine}</span>
          </div>
          <div className="p-3 bg-slate-950 rounded-lg border border-slate-800">
            <span className="text-slate-400 block mb-1">Vector Cache Status</span>
            <span className="font-semibold text-emerald-400">{active.cacheState}</span>
          </div>
        </div>

        <div className="p-3 bg-slate-950 rounded-lg border border-slate-800 space-y-1.5">
          <div className="font-bold text-slate-200">{active.biomarker}</div>
          <p className="text-xs text-slate-300 leading-relaxed">{active.summary}</p>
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
  const [hasCompletedRun, setHasCompletedRun] = useState(false);
  const [isClipPlaying, setIsClipPlaying] = useState(false);
  const intervalRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (intervalRef.current !== null) {
        window.clearInterval(intervalRef.current);
      }
    };
  }, []);

  const pipelineStages = [
    { label: 'INGESTION', desc: 'yt-dlp streaming audio & video metadata...' },
    { label: 'WHISPER ASR', desc: 'Transcribing 48kHz audio into timestamped segments...' },
    { label: 'CHUNKING & EMBEDDING', desc: 'Semantic boundary chunking + 1536d vector generation...' },
    { label: 'PGVECTOR INDEXING', desc: 'HNSW vector indexing in PostgreSQL (< 45ms lookup)...' },
    { label: 'GROUNDED RAG', desc: 'LangChain retrieval with verbatim second-level timestamp citations!' },
  ];

  const handleSimulate = () => {
    if (isProcessing) return;
    if (intervalRef.current !== null) {
      window.clearInterval(intervalRef.current);
    }
    setIsProcessing(true);
    setHasCompletedRun(false);
    setPipelineStep(0);

    let current = 0;
    intervalRef.current = window.setInterval(() => {
      current += 1;
      if (current < pipelineStages.length) {
        setPipelineStep(current);
      } else {
        if (intervalRef.current !== null) {
          window.clearInterval(intervalRef.current);
          intervalRef.current = null;
        }
        setIsProcessing(false);
        setHasCompletedRun(true);
      }
    }, 850);
  };

  return (
    <div className="bg-slate-950 text-slate-100 rounded-2xl p-4 sm:p-5 border border-slate-800 font-mono text-xs shadow-inner">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-3 mb-3">
        <div className="flex items-center gap-2 min-w-0">
          <Video className="w-4 h-4 text-blue-400 shrink-0" />
          <span className="font-bold text-slate-200">VideoAtlas Multimodal Intelligence Engine</span>
        </div>
        <button
          type="button"
          onClick={handleSimulate}
          disabled={isProcessing}
          className="min-h-[44px] inline-flex items-center justify-center gap-1.5 px-3.5 py-2 bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-white font-sans text-xs font-semibold rounded-lg transition-colors cursor-pointer shrink-0"
        >
          <RefreshCw className={`w-3.5 h-3.5 shrink-0 ${isProcessing ? 'animate-spin' : ''}`} />
          {isProcessing ? 'Processing Video...' : 'Simulate Pipeline'}
        </button>
      </div>

      {/* Simulator Mode Tabs */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 mb-4">
        <button
          type="button"
          onClick={() => setActiveTab('rag')}
          className={`min-h-[44px] flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-medium cursor-pointer transition-colors text-left ${
            activeTab === 'rag' ? 'bg-blue-600/30 text-blue-300 border border-blue-500/40' : 'bg-slate-900 text-slate-400 hover:bg-slate-800'
          }`}
        >
          <Sparkles className="w-3.5 h-3.5 shrink-0" />
          <span>Grounded RAG & Timestamp Citations</span>
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('ebook')}
          className={`min-h-[44px] flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-medium cursor-pointer transition-colors text-left ${
            activeTab === 'ebook' ? 'bg-blue-600/30 text-blue-300 border border-blue-500/40' : 'bg-slate-900 text-slate-400 hover:bg-slate-800'
          }`}
        >
          <BookOpen className="w-3.5 h-3.5 shrink-0" />
          <span>Video-to-Book Publishing Engine</span>
        </button>
      </div>

      {/* Live Pipeline State Bar */}
      {(isProcessing || hasCompletedRun) && (
        <div className="mb-4 p-3 bg-slate-900 rounded-xl border border-slate-800">
          <div className="flex items-center gap-2 font-bold mb-1">
            {isProcessing ? (
              <>
                <span className="w-2 h-2 rounded-full bg-blue-500 animate-ping shrink-0" />
                <span className="text-blue-400">STAGE 0{pipelineStep + 1}: {pipelineStages[pipelineStep]?.label}</span>
              </>
            ) : (
              <>
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span className="text-emerald-400">PIPELINE COMPLETE: 5 OF 5 STAGES INDEXED</span>
              </>
            )}
          </div>
          <p className="text-xs text-slate-400 pl-6 font-sans">
            {isProcessing
              ? pipelineStages[pipelineStep]?.desc
              : 'Transcript chunks, pgvector HNSW embeddings, and multilingual e-book chapters are ready across both tabs.'}
          </p>
        </div>
      )}

      {/* Tab 1: Grounded RAG Query Preview */}
      {activeTab === 'rag' && (
        <div className="bg-slate-900 p-3.5 sm:p-4 rounded-xl border border-slate-800 space-y-3 font-sans">
          <div className="flex flex-col sm:flex-row sm:items-center gap-2 text-xs">
            <span className="px-2 py-0.5 rounded bg-blue-900/60 text-blue-300 font-mono font-bold whitespace-nowrap shrink-0 self-start sm:self-auto">
              USER QUERY:
            </span>
            <span className="text-slate-200">"How does HNSW vector indexing accelerate query retrieval in pgvector?"</span>
          </div>

          <div className="bg-slate-950 p-3.5 rounded-lg border border-slate-800/80 space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="text-emerald-400 font-bold flex items-center gap-1.5 font-mono whitespace-nowrap">
                <CheckCircle2 className="w-3.5 h-3.5 shrink-0" /> GROUNDED RAG ANSWER
              </span>
              <span className="text-slate-400 font-mono text-xs whitespace-nowrap">Latency: 38ms • pgvector HNSW</span>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              HNSW (Hierarchical Navigable Small World) structures vectors into multi-layer proximity graphs. Instead of brute-force sequential scanning across 1536 dimensions, search starts at the sparsest top layer and zooms in, achieving logarithmic time complexity during nearest neighbor search.
            </p>
            {/* Interactive Grounded Timestamp Citation */}
            <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-slate-800/60 font-mono text-xs">
              <span className="text-slate-400">Cited Video Segment:</span>
              <button
                type="button"
                onClick={() => setIsClipPlaying((prev) => !prev)}
                className="min-h-[44px] inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-600/20 text-blue-300 border border-blue-500/30 cursor-pointer hover:bg-blue-600/40 transition-colors"
              >
                <Clock className="w-3.5 h-3.5 text-blue-400 shrink-0" />
                <span>04:22 - 04:58</span>
                <Play className="w-3 h-3 ml-0.5 fill-current shrink-0" />
              </button>
              <span className="text-slate-400 text-xs">
                {isClipPlaying ? 'Previewing cited transcript segment' : '(Click to preview segment)'}
              </span>
            </div>

            {isClipPlaying && (
              <div className="p-3 rounded-lg bg-blue-950/40 border border-blue-800/60 text-xs text-blue-100 font-sans">
                <span className="font-mono font-bold text-blue-300 block mb-1">[04:22 - 04:58] Transcript Sync:</span>
                "...at the upper HNSW layers, long-range edges skip thousands of chunks in one hop before descending into dense neighborhoods for exact cosine recall."
              </div>
            )}

            {/* AI Reasoning Trace Accordion */}
            <AiReasoningTrace
              defaultOpen={true}
              totalTime="352ms"
              steps={[
                { title: 'Whisper ASR Audio Transcription', detail: 'Transcribed 48kHz audio into timestamped segments with 99.2% confidence', durationMs: 120, status: 'done' },
                { title: 'Semantic Boundary Chunking', detail: 'Rolling 512-token windows with 64-token overlap preserved topic cohesion', durationMs: 85, status: 'done' },
                { title: '1536d Vector Generation', detail: 'text-embedding-3-small generated normalized chunk embeddings', durationMs: 64, status: 'done' },
                { title: 'pgvector HNSW ANN Search', detail: 'Traversed graph layers; returned top-3 nearest segments (distance < 0.18)', durationMs: 38, status: 'done' },
                { title: 'Verbatim Citation Mapping', detail: 'Cross-validated context and mapped grounded playback timestamp to [04:22 - 04:58]', durationMs: 45, status: 'done' },
              ]}
            />
          </div>
        </div>
      )}

      {/* Tab 2: Video-to-Book Publishing Preview */}
      {activeTab === 'ebook' && (
        <div className="bg-slate-900 p-4 rounded-xl border border-slate-800 space-y-3 font-sans">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="font-bold text-slate-200 flex items-center gap-1.5 font-mono">
              <BookOpen className="w-3.5 h-3.5 text-blue-400 shrink-0" /> Automated Video-to-Book Output
            </span>
            <span className="text-xs text-emerald-400 bg-emerald-950/60 border border-emerald-800/60 px-2.5 py-0.5 rounded-full font-mono whitespace-nowrap">
              PDF Generated in 7.4s
            </span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs font-mono">
            <div className="p-2.5 bg-slate-950 rounded-lg border border-slate-800">
              <span className="text-slate-400 block text-xs">Multilingual Reshaping:</span>
              <span className="text-slate-200 font-semibold">Tamil, Hindi & English</span>
            </div>
            <div className="p-2.5 bg-slate-950 rounded-lg border border-slate-800">
              <span className="text-slate-400 block text-xs">Formatting Engine:</span>
              <span className="text-slate-200 font-semibold">ReportLab + PyMuPDF</span>
            </div>
            <div className="p-2.5 bg-slate-950 rounded-lg border border-slate-800">
              <span className="text-slate-400 block text-xs">Extracted Syntax:</span>
              <span className="text-blue-400 font-semibold">Syntax Highlighted Code</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
