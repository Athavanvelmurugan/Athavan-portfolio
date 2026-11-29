import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Maximize2, Minimize2, RotateCcw, Send, User, X } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
}

const BOT_NAME = 'Ask Athavan';
const LAUNCHER_LABEL = 'Ask Me';
const STORAGE_KEY = 'athavan_portfolio_chat_v1';
const MAX_HISTORY_TURNS = 6;
const API_BASE =
  (import.meta.env.VITE_CHAT_API_URL as string | undefined)?.replace(/\/$/, '') || 'http://localhost:8000';

const WELCOME_MESSAGE =
  `Welcome to **${BOT_NAME}**! 👋 I'm Athavan V's personal AI portfolio assistant.\n\n` +
  `Ask me about his **production AI systems**, **RAG & LLM architectures**, **work experience**, or **A-to-Z tech stack**—I'd love to show you what he builds best!`;

const BOT_AVATAR_SRC = '/athavan-avatar.png';

const STARTER_PROMPTS = [
  'What AI projects has Athavan built?',
  'Why is Athavan strong in AI & RAG?',
  'Summarize his work experience',
  'What is his core tech stack?',
];

function AssistantMarkdown({ content }: { content: string }) {
  return (
    <ReactMarkdown
      remarkPlugins={[remarkGfm]}
      components={{
        p: ({ children }) => <p className="mb-2 last:mb-0 leading-relaxed">{children}</p>,
        strong: ({ children }) => <strong className="font-semibold text-slate-900">{children}</strong>,
        ul: ({ children }) => <ul className="my-1.5 space-y-1.5 pl-4 list-disc marker:text-blue-600">{children}</ul>,
        ol: ({ children }) => <ol className="my-1.5 space-y-1.5 pl-4 list-decimal marker:text-blue-600">{children}</ol>,
        li: ({ children }) => <li className="leading-relaxed">{children}</li>,
        h1: ({ children }) => <h3 className="text-sm font-bold text-slate-900 mt-2 mb-1">{children}</h3>,
        h2: ({ children }) => <h3 className="text-sm font-bold text-slate-900 mt-2 mb-1">{children}</h3>,
        h3: ({ children }) => <h4 className="text-xs sm:text-sm font-semibold text-slate-900 mt-1.5 mb-1">{children}</h4>,
        code: ({ children }) => (
          <code className="px-1.5 py-0.5 rounded-md bg-slate-100 text-blue-700 font-mono text-[11px] sm:text-xs font-medium break-words">
            {children}
          </code>
        ),
        a: ({ href, children }) => (
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-600 underline underline-offset-2 hover:text-blue-700 break-all"
          >
            {children}
          </a>
        ),
      }}
    >
      {content}
    </ReactMarkdown>
  );
}

function TypingIndicator() {
  return (
    <div className="flex items-center gap-2 py-0.5">
      <div className="flex items-center gap-1">
        <span className="w-1.5 h-1.5 rounded-full bg-blue-600 animate-bounce [animation-delay:-0.3s]" />
        <span className="w-1.5 h-1.5 rounded-full bg-blue-600 animate-bounce [animation-delay:-0.15s]" />
        <span className="w-1.5 h-1.5 rounded-full bg-blue-600 animate-bounce" />
      </div>
      <span className="text-[11px] text-slate-400 font-medium">{BOT_NAME} is thinking...</span>
    </div>
  );
}

export function PortfolioChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>(() => {
    try {
      const saved = sessionStorage.getItem(STORAGE_KEY);
      if (!saved) return [];
      const parsed = JSON.parse(saved) as ChatMessage[];
      return Array.isArray(parsed) ? parsed.slice(-12) : [];
    } catch {
      return [];
    }
  });
  const [input, setInput] = useState('');
  const [isStreaming, setIsStreaming] = useState(false);
  const [isWaking, setIsWaking] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [mobileViewport, setMobileViewport] = useState<{ height: number; offsetTop: number } | null>(null);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);
  const warmedRef = useRef(false);

  useEffect(() => {
    if (!isOpen) return;

    const updateViewport = () => {
      if (window.innerWidth >= 640) {
        setMobileViewport(null);
        return;
      }
      const vv = window.visualViewport;
      if (vv) {
        setMobileViewport({ height: vv.height, offsetTop: vv.offsetTop });
      } else {
        setMobileViewport({ height: window.innerHeight, offsetTop: 0 });
      }
    };

    updateViewport();
    const vv = window.visualViewport;
    vv?.addEventListener('resize', updateViewport);
    vv?.addEventListener('scroll', updateViewport);
    window.addEventListener('resize', updateViewport);

    const prevOverflow = document.body.style.overflow;
    if (window.innerWidth < 640) {
      document.body.style.overflow = 'hidden';
    }

    return () => {
      vv?.removeEventListener('resize', updateViewport);
      vv?.removeEventListener('scroll', updateViewport);
      window.removeEventListener('resize', updateViewport);
      document.body.style.overflow = prevOverflow;
    };
  }, [isOpen]);

  useEffect(() => {
    try {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(messages.slice(-12)));
    } catch {
      // Ignore storage quota errors
    }
  }, [messages]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isOpen, isStreaming, isExpanded]);

  const warmBackend = () => {
    if (warmedRef.current) return;
    warmedRef.current = true;
    fetch(`${API_BASE}/health`, { method: 'GET' }).catch(() => {
      warmedRef.current = false;
    });
  };

  const handleOpenToggle = () => {
    const next = !isOpen;
    setIsOpen(next);
    if (next) warmBackend();
  };

  const handleClear = () => {
    if (isStreaming) return;
    setMessages([]);
    setErrorMsg(null);
    sessionStorage.removeItem(STORAGE_KEY);
  };

  const sendQuestion = async (rawText: string) => {
    const question = rawText.trim();
    if (!question || isStreaming) return;

    setErrorMsg(null);
    setInput('');
    const historyToSend = messages
      .filter((m) => m.content.trim().length > 0)
      .slice(-MAX_HISTORY_TURNS)
      .map((m) => ({ role: m.role, content: m.content.trim().slice(0, 1500) }));

    setMessages((prev) => [
      ...prev,
      { role: 'user', content: question },
      { role: 'assistant', content: '' },
    ]);
    setIsStreaming(true);

    const wakeTimer = window.setTimeout(() => setIsWaking(true), 3000);
    const controller = new AbortController();
    const abortTimer = window.setTimeout(() => controller.abort(), 60000);

    try {
      const response = await fetch(`${API_BASE}/api/chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: question, history: historyToSend }),
        signal: controller.signal,
      });

      window.clearTimeout(wakeTimer);
      setIsWaking(false);

      if (!response.ok) {
        let detail = 'Unable to reach the assistant right now.';
        try {
          const errJson = (await response.json()) as { detail?: string | Array<{ msg?: string }> };
          if (typeof errJson.detail === 'string') {
            detail = errJson.detail;
          } else if (Array.isArray(errJson.detail) && errJson.detail[0]?.msg) {
            detail = errJson.detail[0].msg;
          }
        } catch {
          // Keep default message
        }
        throw new Error(detail);
      }

      if (!response.body) {
        throw new Error('Streaming is not supported by this browser.');
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let buffer = '';

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        buffer += decoder.decode(value, { stream: true });
        const events = buffer.split('\n\n');
        buffer = events.pop() ?? '';

        for (const evt of events) {
          const line = evt.trim();
          if (!line.startsWith('data: ')) continue;
          const payload = JSON.parse(line.slice(6)) as {
            type: 'delta' | 'done' | 'error';
            content?: string;
            message?: string;
          };

          if (payload.type === 'delta' && payload.content) {
            setMessages((prev) => {
              const updated = [...prev];
              const lastIdx = updated.length - 1;
              if (lastIdx >= 0 && updated[lastIdx].role === 'assistant') {
                updated[lastIdx] = {
                  ...updated[lastIdx],
                  content: updated[lastIdx].content + payload.content,
                };
              }
              return updated;
            });
          } else if (payload.type === 'error') {
            throw new Error(payload.message || 'Stream error occurred.');
          }
        }
      }
    } catch (err) {
      const msg =
        err instanceof DOMException && err.name === 'AbortError'
          ? 'Request timed out. The free-tier server may still be waking up—please try again.'
          : err instanceof Error
            ? err.message
            : 'Something went wrong. Please try again.';

      setErrorMsg(msg);
      setMessages((prev) => {
        const last = prev[prev.length - 1];
        if (last?.role === 'assistant' && !last.content) {
          return prev.slice(0, -1);
        }
        return prev;
      });
    } finally {
      window.clearTimeout(wakeTimer);
      window.clearTimeout(abortTimer);
      setIsWaking(false);
      setIsStreaming(false);
    }
  };

  return (
    <div
      style={
        isOpen && mobileViewport
          ? { top: `${mobileViewport.offsetTop}px`, height: `${mobileViewport.height}px` }
          : undefined
      }
      className={`fixed z-50 print:hidden flex flex-col items-end ${
        isOpen ? 'left-0 right-0 top-0 sm:inset-auto sm:bottom-5 sm:right-5' : 'bottom-4 right-4 sm:bottom-5 sm:right-5'
      }`}
    >
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            className={`bg-white sm:border border-slate-200 sm:rounded-2xl shadow-2xl flex flex-col overflow-hidden transition-all duration-200 ${
              isExpanded
                ? 'w-full h-full sm:mb-3 sm:w-[min(760px,calc(100vw-2rem))] sm:h-[calc(100dvh-7rem)]'
                : 'w-full h-full sm:mb-3 sm:w-[385px] sm:max-w-[calc(100vw-2rem)] sm:h-[520px] sm:max-h-[calc(100dvh-7rem)]'
            }`}
          >
            {/* Header */}
            <div className="px-3.5 sm:px-4 py-2.5 sm:py-3 bg-slate-900 text-white flex items-center justify-between shrink-0">
              <div className="flex items-center gap-2.5 min-w-0">
                <img
                  src={BOT_AVATAR_SRC}
                  alt={BOT_NAME}
                  className="w-9 h-9 rounded-full object-cover shrink-0 shadow-xs"
                />
                <div className="min-w-0">
                  <p className="text-sm font-semibold leading-tight truncate">{BOT_NAME}</p>
                  <p className="text-[11px] text-slate-300 truncate">Ask about Athavan&apos;s portfolio</p>
                </div>
              </div>
              <div className="flex items-center gap-1 shrink-0">
                <button
                  type="button"
                  onClick={() => setIsExpanded((prev) => !prev)}
                  title={isExpanded ? 'Compact view' : 'Expand vertical full-screen'}
                  className="hidden sm:inline-flex items-center justify-center min-w-[36px] min-h-[36px] rounded-lg text-slate-300 hover:text-white hover:bg-white/10 transition-colors"
                >
                  {isExpanded ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
                </button>
                <button
                  type="button"
                  onClick={handleClear}
                  disabled={isStreaming}
                  title="Clear chat"
                  className="inline-flex items-center justify-center min-w-[44px] min-h-[44px] sm:min-w-[36px] sm:min-h-[36px] rounded-lg text-slate-300 hover:text-white hover:bg-white/10 transition-colors disabled:opacity-40"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  title="Close chat"
                  className="inline-flex items-center justify-center min-w-[44px] min-h-[44px] sm:min-w-[36px] sm:min-h-[36px] rounded-lg text-slate-300 hover:text-white hover:bg-white/10 transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 min-h-0 overflow-y-auto overscroll-contain p-3 sm:p-3.5 space-y-3.5 bg-slate-50/80">
              {/* Default Welcome Message */}
              <div className="flex items-end gap-2 justify-start">
                <img
                  src={BOT_AVATAR_SRC}
                  alt={BOT_NAME}
                  className="w-7 h-7 rounded-full object-cover shrink-0 shadow-xs"
                />
                <div className="max-w-[85%] min-w-0 break-words rounded-2xl rounded-bl-sm px-3.5 py-2.5 text-sm bg-white border border-slate-200 text-slate-800 shadow-xs">
                  <AssistantMarkdown content={WELCOME_MESSAGE} />
                </div>
              </div>

              {messages.length === 0 && (
                <div className="pl-9 flex flex-wrap gap-1.5">
                  {STARTER_PROMPTS.map((prompt) => (
                    <button
                      key={prompt}
                      type="button"
                      onClick={() => sendQuestion(prompt)}
                      className="text-left text-xs min-h-[36px] px-3 py-1.5 rounded-lg bg-white border border-slate-200 text-slate-700 hover:border-blue-400 hover:text-blue-700 transition-colors shadow-2xs"
                    >
                      {prompt}
                    </button>
                  ))}
                </div>
              )}

              {messages.map((msg, idx) =>
                msg.role === 'user' ? (
                  <div key={`user-${idx}`} className="flex items-end gap-2 justify-end">
                    <div className="max-w-[82%] min-w-0 break-words rounded-2xl rounded-br-sm px-3.5 py-2 text-sm leading-relaxed whitespace-pre-wrap bg-slate-900 text-white shadow-xs">
                      {msg.content}
                    </div>
                    <span className="w-7 h-7 rounded-full bg-blue-600 text-white flex items-center justify-center shrink-0 shadow-xs">
                      <User className="w-4 h-4" />
                    </span>
                  </div>
                ) : (
                  <div key={`assistant-${idx}`} className="flex items-end gap-2 justify-start">
                    <img
                      src={BOT_AVATAR_SRC}
                      alt={BOT_NAME}
                      className="w-7 h-7 rounded-full object-cover shrink-0 shadow-xs"
                    />
                    <div className="max-w-[85%] min-w-0 break-words rounded-2xl rounded-bl-sm px-3.5 py-2.5 text-sm bg-white border border-slate-200 text-slate-800 shadow-xs">
                      {msg.content ? (
                        <AssistantMarkdown content={msg.content} />
                      ) : (
                        isStreaming && idx === messages.length - 1 && <TypingIndicator />
                      )}
                    </div>
                  </div>
                )
              )}

              {isWaking && (
                <p className="text-[11px] text-amber-700 bg-amber-50 border border-amber-200 rounded-lg px-2.5 py-1.5">
                  Waking up server (free tier may take ~30s)...
                </p>
              )}

              {errorMsg && (
                <p className="text-[11px] text-red-700 bg-red-50 border border-red-200 rounded-lg px-2.5 py-1.5">
                  {errorMsg}
                </p>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                sendQuestion(input);
              }}
              className="p-2.5 pb-[max(0.625rem,env(safe-area-inset-bottom))] bg-white border-t border-slate-200 flex items-center gap-2 shrink-0"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onFocus={() => {
                  window.setTimeout(() => messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' }), 150);
                }}
                maxLength={500}
                placeholder="Ask about Athavan..."
                disabled={isStreaming}
                className="flex-1 min-w-0 text-base sm:text-sm min-h-[44px] sm:min-h-[38px] px-3 py-2 rounded-xl border border-slate-200 focus:outline-none focus:border-blue-500 text-slate-900 placeholder:text-slate-400 disabled:bg-slate-50"
              />
              <button
                type="submit"
                disabled={isStreaming || !input.trim()}
                aria-label="Send message"
                className="inline-flex items-center justify-center min-w-[44px] min-h-[44px] sm:min-w-[38px] sm:min-h-[38px] rounded-xl bg-blue-600 text-white hover:bg-blue-700 transition-colors disabled:opacity-40 disabled:cursor-not-allowed shrink-0"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Circular Fixed Launcher Button (hidden on mobile while chat is full-screen) */}
      <button
        type="button"
        onClick={handleOpenToggle}
        onMouseEnter={warmBackend}
        aria-label={`Open ${BOT_NAME} chat`}
        className={`group flex flex-col items-center gap-1 focus:outline-none ${isOpen ? 'hidden sm:flex' : 'flex'}`}
      >
        <span className="w-14 h-14 sm:w-16 sm:h-16 rounded-full overflow-hidden shadow-xl group-hover:scale-105 transition-transform flex items-center justify-center">
          <img
            src={BOT_AVATAR_SRC}
            alt={BOT_NAME}
            className="w-full h-full rounded-full object-cover"
          />
        </span>
        <span className="px-2.5 py-0.5 rounded-full bg-slate-900 text-white text-[10px] font-semibold tracking-wide shadow-md">
          {LAUNCHER_LABEL}
        </span>
      </button>
    </div>
  );
}
