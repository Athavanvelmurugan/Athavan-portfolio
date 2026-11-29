import React, { useState } from 'react';
import { Modal } from '../ui/Modal';
import { Button } from '../ui/Button';
import { Badge } from '../ui/Badge';
import { PERSONAL_DATA } from '../../data/personal';
import { WORK_EXPERIENCE } from '../../data/experience';
import { LinkedinIcon, GithubIcon } from '../ui/SocialIcons';
import { Download, Copy, Check, Printer, Mail, Phone, MapPin, Globe } from 'lucide-react';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const RESUME_KEY_PROJECTS = [
  {
    title: 'VideoAtlas AI (VideoLearn) — Multimodal Video Intelligence & RAG Platform',
    period: 'Oct 2026 – Nov 2026',
    tech: 'Python, FastAPI, PostgreSQL, pgvector, LangChain, Whisper, Next.js, ReportLab, Redis',
    summary: 'Built an 11-stage ingestion pipeline, grounded RAG chatbot with timestamp citations, and ReportLab Video-to-Book PDF engine.',
  },
  {
    title: 'Remembers Health Intelligence Platform — Multi-Tenant AI Healthcare SaaS',
    period: 'May 2026 – Jul 2026',
    tech: 'Python, FastAPI, PostgreSQL, Azure AI, Azure OpenAI, RAG, SQLAlchemy',
    summary: 'Built schema-per-tenant clinical SaaS with hybrid Azure AI + PaddleOCR extraction, disease-risk analytics, and cached clinical RAG.',
  },
  {
    title: 'Autonomous AI Test Automation & Self-Healing QA Platform',
    period: 'Jul 2026 – Present',
    tech: 'Python, FastAPI, AWS Bedrock, GraphRAG, MCP, Playwright, PostgreSQL',
    summary: 'Built Tree-sitter AST code-graph analysis, Playwright execution telemetry, and GraphRAG self-healing locator repair.',
  },
];

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose }) => {
  const [copied, setCopied] = useState(false);

  const fullResumeText = `
${PERSONAL_DATA.name.toUpperCase()}
${PERSONAL_DATA.title}
${PERSONAL_DATA.location} | ${PERSONAL_DATA.phone} | ${PERSONAL_DATA.email}
LinkedIn: ${PERSONAL_DATA.linkedin} | GitHub: ${PERSONAL_DATA.github} | Portfolio: ${PERSONAL_DATA.portfolioUrl}

CAREER OBJECTIVE
${PERSONAL_DATA.careerObjective}

WORK EXPERIENCE

${WORK_EXPERIENCE.map(
  (exp) => `${exp.title} — ${exp.company} (${exp.period})
Location: ${exp.location}
${exp.detailedBullets.map((bullet) => `• ${bullet}`).join('\n')}`
).join('\n\n')}

KEY SYSTEMS SHIPPED

${RESUME_KEY_PROJECTS.map(
  (proj) => `${proj.title} (${proj.period})
Stack: ${proj.tech}
• ${proj.summary}`
).join('\n\n')}

EDUCATION
${PERSONAL_DATA.education.degree} (${PERSONAL_DATA.education.period})
${PERSONAL_DATA.education.institution}, ${PERSONAL_DATA.education.location} | CGPA: ${PERSONAL_DATA.education.cgpa}

TECHNICAL SKILLS
• AI / LLM: OpenAI, Gemini & Claude APIs, LangChain, Whisper ASR, RAG, LLM-powered chatbots, OCR document extraction, prompt engineering
• Backend: FastAPI, Spring Boot, Spring MVC, RESTful APIs, Microservices, Python, Java 8, SQLAlchemy | Frontend: React, Next.js
• Databases & Tools: PostgreSQL, pgvector (HNSW), MySQL, Spring Data JPA, Hibernate, Redis, Celery, Docker, Playwright, Git & GitHub

ACHIEVEMENTS & CERTIFICATIONS
${PERSONAL_DATA.certifications.map((cert) => `• ${cert}`).join('\n')}
  `.trim();

  const handleCopy = () => {
    navigator.clipboard.writeText(fullResumeText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Curriculum Vitae" subtitle="Athavan V — AI Engineer" maxWidth="4xl">
      <div className="space-y-6">
        {/* Action Header */}
        <div className="flex flex-wrap items-center justify-between gap-3 p-4 bg-slate-50 border border-slate-200/80 rounded-xl print:hidden">
          <div className="flex items-center gap-2 text-xs font-medium text-slate-600">
            <Badge variant="green" dot>Verified Engineering Resume</Badge>
            <span className="hidden sm:inline">• PDF / Print Ready</span>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Button variant="outline" size="sm" className="min-h-[44px]" onClick={handleCopy} iconLeft={copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}>
              {copied ? 'Copied' : 'Copy Text'}
            </Button>
            <a
              href="/Athavan_V_Resume.pdf"
              download="Athavan_V_Resume.pdf"
              className="min-h-[44px] inline-flex items-center justify-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-xl bg-white hover:bg-slate-50 text-slate-900 border border-slate-200 hover:border-slate-300 shadow-xs transition-all"
            >
              <Download className="w-3.5 h-3.5 shrink-0 text-blue-600" />
              <span>Download PDF</span>
            </a>
            <Button variant="primary" size="sm" className="min-h-[44px]" onClick={handlePrint} iconLeft={<Printer className="w-3.5 h-3.5" />}>
              Print Resume
            </Button>
          </div>
        </div>

        {/* Printable Resume Document Container */}
        <div className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-10 shadow-xs space-y-8 text-slate-900 font-sans print:shadow-none print:border-none print:p-0 print:space-y-2.5 print:text-[10.5px] print:leading-tight">
          
          {/* Header */}
          <div className="border-b border-slate-200 pb-6 print:pb-2">
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 print:text-xl">{PERSONAL_DATA.name}</h1>
            <p className="text-base sm:text-lg font-semibold text-blue-600 mt-1 print:text-xs print:mt-0.5">{PERSONAL_DATA.title}</p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 mt-4 text-xs text-slate-600 font-medium print:mt-1.5 print:gap-1 print:text-[10px]">
              <span className="flex items-center gap-1.5 min-w-0">
                <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                <span className="break-words">{PERSONAL_DATA.location}</span>
              </span>
              <span className="flex items-center gap-1.5 min-w-0">
                <Phone className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                <span>{PERSONAL_DATA.phone}</span>
              </span>
              <span className="flex items-center gap-1.5 min-w-0">
                <Mail className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                <span className="break-all">{PERSONAL_DATA.email}</span>
              </span>
              <a href={PERSONAL_DATA.linkedin} target="_blank" rel="noreferrer" className="min-h-[44px] lg:min-h-0 flex items-center gap-1.5 text-blue-600 hover:underline min-w-0">
                <LinkedinIcon className="w-3.5 h-3.5 shrink-0" />
                <span className="break-all">linkedin.com/in/athavan-v</span>
              </a>
              <a href={PERSONAL_DATA.github} target="_blank" rel="noreferrer" className="min-h-[44px] lg:min-h-0 flex items-center gap-1.5 text-blue-600 hover:underline min-w-0">
                <GithubIcon className="w-3.5 h-3.5 shrink-0" />
                <span className="break-all">github.com/Athavanvelmurugan</span>
              </a>
              <a href={PERSONAL_DATA.portfolioUrl} target="_blank" rel="noreferrer" className="min-h-[44px] lg:min-h-0 flex items-center gap-1.5 text-blue-600 hover:underline min-w-0">
                <Globe className="w-3.5 h-3.5 shrink-0" />
                <span className="break-all">athavan-portfolio.vercel.app</span>
              </a>
            </div>
          </div>

          {/* Objective */}
          <div>
            <h2 className="text-xs font-bold tracking-wider text-slate-500 uppercase mb-2 print:mb-1 print:text-[10px]">Career Objective</h2>
            <p className="text-sm text-slate-700 leading-relaxed font-medium print:text-[10.5px] print:leading-snug">
              {PERSONAL_DATA.careerObjective}
            </p>
          </div>

          {/* Experience */}
          <div>
            <h2 className="text-xs font-bold tracking-wider text-slate-500 uppercase mb-4 print:mb-1.5 print:text-[10px]">Work Experience</h2>
            <div className="space-y-6 print:space-y-2">
              {WORK_EXPERIENCE.map((exp) => (
                <div key={exp.id} className="border-l-2 border-slate-200 pl-4 space-y-2 print:space-y-1 print:pl-2.5">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-base font-bold text-slate-900 print:text-xs">{exp.title} <span className="text-slate-500 font-normal">@ {exp.company}</span></h3>
                    <span className="text-xs font-medium text-slate-500 print:text-[10px]">{exp.period}</span>
                  </div>
                  <ul className="space-y-1.5 text-xs text-slate-700 list-disc list-inside print:space-y-0.5 print:text-[10px]">
                    {exp.detailedBullets.map((bullet, idx) => (
                      <li key={idx} className="leading-relaxed print:leading-tight">{bullet}</li>
                    ))}
                  </ul>
                  <div className="flex flex-wrap gap-1.5 pt-1 print:hidden">
                    {exp.technologies.map((tech) => (
                      <Badge key={tech} variant="slate" size="sm">{tech}</Badge>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Key Projects (synced with Athavan_V_Resume.html) */}
          <div>
            <h2 className="text-xs font-bold tracking-wider text-slate-500 uppercase mb-4 print:mb-1.5 print:text-[10px]">Shipped AI Systems</h2>
            <div className="space-y-4 print:space-y-1.5">
              {RESUME_KEY_PROJECTS.map((proj) => (
                <div key={proj.title} className="border-l-2 border-blue-200 pl-4 space-y-1 print:pl-2.5 print:space-y-0.5">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-sm font-bold text-slate-900 print:text-[11px]">{proj.title}</h3>
                    <span className="text-xs font-medium text-slate-500 print:text-[10px]">{proj.period}</span>
                  </div>
                  <p className="text-xs font-mono text-slate-500 print:text-[9.5px]">{proj.tech}</p>
                  <p className="text-xs text-slate-700 leading-relaxed print:text-[10px] print:leading-tight">{proj.summary}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Education */}
          <div>
            <h2 className="text-xs font-bold tracking-wider text-slate-500 uppercase mb-3 print:mb-1 print:text-[10px]">Education</h2>
            <div className="flex flex-wrap items-start justify-between gap-2 text-xs print:text-[10px]">
              <div className="min-w-0">
                <h3 className="font-bold text-slate-900 text-sm print:text-[11px]">{PERSONAL_DATA.education.degree}</h3>
                <p className="text-slate-600 font-medium">{PERSONAL_DATA.education.institution}, {PERSONAL_DATA.education.location}</p>
              </div>
              <div className="sm:text-right">
                <span className="font-semibold text-slate-700">{PERSONAL_DATA.education.period}</span>
                <p className="text-blue-600 font-bold">CGPA: {PERSONAL_DATA.education.cgpa}</p>
              </div>
            </div>
          </div>

          {/* Key Skills */}
          <div>
            <h2 className="text-xs font-bold tracking-wider text-slate-500 uppercase mb-3 print:mb-1 print:text-[10px]">Technical Skills Matrix</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs print:grid-cols-2 print:gap-1.5 print:text-[10px]">
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-200/80 print:p-1.5">
                <span className="font-bold text-slate-900">AI & LLM Systems</span>
                <p className="text-slate-600 mt-1 print:mt-0.5">OpenAI, Gemini & Claude APIs, LangChain, Whisper ASR, RAG Systems, Hybrid OCR (PaddleOCR, Azure AI), Azure OpenAI, AWS Bedrock, GraphRAG, MCP</p>
              </div>
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-200/80 print:p-1.5">
                <span className="font-bold text-slate-900">Backend & Core Languages</span>
                <p className="text-slate-600 mt-1 print:mt-0.5">FastAPI, Python, Java 8, Spring Boot, Spring MVC, RESTful Microservices, Next.js, React, ReportLab, SQLAlchemy</p>
              </div>
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-200/80 print:p-1.5">
                <span className="font-bold text-slate-900">Databases & Caching</span>
                <p className="text-slate-600 mt-1 print:mt-0.5">PostgreSQL, pgvector (HNSW Indexing), MySQL, Spring Data JPA, Hibernate ORM, Redis, Schema Isolation</p>
              </div>
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-200/80 print:p-1.5">
                <span className="font-bold text-slate-900">Automation & Tooling</span>
                <p className="text-slate-600 mt-1 print:mt-0.5">Playwright, Postman, Swagger, Celery Task Queues, Docker, Git & GitHub, Maven, WebSockets</p>
              </div>
            </div>
          </div>

          {/* Certifications & Achievements */}
          <div>
            <h2 className="text-xs font-bold tracking-wider text-slate-500 uppercase mb-3 print:mb-1 print:text-[10px]">Certifications & Achievements</h2>
            <ul className="space-y-1 text-xs text-slate-700 list-disc list-inside print:space-y-0.5 print:text-[10px]">
              {PERSONAL_DATA.certifications.map((cert, idx) => (
                <li key={idx} className="font-medium">{cert}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </Modal>
  );
};
