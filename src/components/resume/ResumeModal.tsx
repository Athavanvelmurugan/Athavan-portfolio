import React, { useState } from 'react';
import { Modal } from '../ui/Modal';
import { Button } from '../ui/Button';
import { Badge } from '../ui/Badge';
import { PERSONAL_DATA } from '../../data/personal';
import { WORK_EXPERIENCE } from '../../data/experience';
import { LinkedinIcon, GithubIcon } from '../ui/SocialIcons';
import { Download, Copy, Check, Printer, Mail, Phone, MapPin } from 'lucide-react';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose }) => {
  const [copied, setCopied] = useState(false);

  const fullResumeText = `
${PERSONAL_DATA.name.toUpperCase()}
${PERSONAL_DATA.title}
${PERSONAL_DATA.location} | ${PERSONAL_DATA.phone} | ${PERSONAL_DATA.email}
LinkedIn: ${PERSONAL_DATA.linkedin} | GitHub: ${PERSONAL_DATA.github}

CAREER OBJECTIVE
${PERSONAL_DATA.careerObjective}

WORK EXPERIENCE

${WORK_EXPERIENCE.map(
  (exp) => `${exp.title} — ${exp.company} (${exp.period})
Location: ${exp.location}
${exp.detailedBullets.map((bullet) => `• ${bullet}`).join('\n')}`
).join('\n\n')}

EDUCATION
${PERSONAL_DATA.education.degree} (${PERSONAL_DATA.education.period})
${PERSONAL_DATA.education.institution}, ${PERSONAL_DATA.education.location} | CGPA: ${PERSONAL_DATA.education.cgpa}

TECHNICAL SKILLS
• AI / LLM: OpenAI, Gemini & Claude APIs, LangChain, Whisper ASR, RAG, LLM-powered chatbots, OCR document extraction, prompt engineering
• Backend: FastAPI, Spring Boot, Spring MVC, RESTful APIs, Microservices, Python, Java 8, Pydantic, SQLAlchemy | Frontend: React, Next.js
• Databases & Tools: PostgreSQL, pgvector (HNSW), MySQL, Spring Data JPA, Hibernate, Redis, Celery, Docker, Playwright, Git & GitHub

ACHIEVEMENTS & CERTIFICATIONS
${PERSONAL_DATA.certifications.map((cert) => `• ${cert}`).join('\n')}
  `.trim();

  const handleCopy = () => {
    navigator.clipboard.writeText(fullResumeText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    const element = document.createElement('a');
    const file = new Blob([fullResumeText], { type: 'text/plain' });
    const objectUrl = URL.createObjectURL(file);
    element.href = objectUrl;
    element.download = 'Athavan_V_AI_Engineer_Resume.txt';
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
    setTimeout(() => URL.revokeObjectURL(objectUrl), 1000);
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
            <Button variant="outline" size="sm" className="min-h-[44px]" onClick={handleDownload} iconLeft={<Download className="w-3.5 h-3.5" />}>
              Download TXT
            </Button>
            <Button variant="primary" size="sm" className="min-h-[44px]" onClick={handlePrint} iconLeft={<Printer className="w-3.5 h-3.5" />}>
              Print Resume
            </Button>
          </div>
        </div>

        {/* Printable Resume Document Container */}
        <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-10 shadow-xs space-y-8 text-slate-900 font-sans print:shadow-none print:border-none print:p-0">
          
          {/* Header */}
          <div className="border-b border-slate-200 pb-6">
            <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">{PERSONAL_DATA.name}</h1>
            <p className="text-lg font-semibold text-blue-600 mt-1">{PERSONAL_DATA.title}</p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2 mt-4 text-xs text-slate-600 font-medium">
              <span className="flex items-center gap-1.5"><MapPin className="w-3.5 h-3.5 text-slate-400" /> {PERSONAL_DATA.location}</span>
              <span className="flex items-center gap-1.5"><Phone className="w-3.5 h-3.5 text-slate-400" /> {PERSONAL_DATA.phone}</span>
              <span className="flex items-center gap-1.5"><Mail className="w-3.5 h-3.5 text-slate-400" /> {PERSONAL_DATA.email}</span>
              <a href={PERSONAL_DATA.linkedin} target="_blank" rel="noreferrer" className="flex items-center gap-1.5 text-blue-600 hover:underline">
                <LinkedinIcon className="w-3.5 h-3.5" /> linkedin.com/in/athavan-v
              </a>
              <a href={PERSONAL_DATA.github} target="_blank" rel="noreferrer" className="flex items-center gap-1.5 text-blue-600 hover:underline">
                <GithubIcon className="w-3.5 h-3.5" /> github.com/Athavanvelmurugan
              </a>
            </div>
          </div>

          {/* Objective */}
          <div>
            <h2 className="text-xs font-bold tracking-wider text-slate-500 uppercase mb-2">Career Objective</h2>
            <p className="text-sm text-slate-700 leading-relaxed font-medium">
              {PERSONAL_DATA.careerObjective}
            </p>
          </div>

          {/* Experience */}
          <div>
            <h2 className="text-xs font-bold tracking-wider text-slate-500 uppercase mb-4">Work Experience</h2>
            <div className="space-y-6">
              {WORK_EXPERIENCE.map((exp) => (
                <div key={exp.id} className="border-l-2 border-slate-200 pl-4 space-y-2">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-base font-bold text-slate-900">{exp.title} <span className="text-slate-500 font-normal">@ {exp.company}</span></h3>
                    <span className="text-xs font-medium text-slate-500">{exp.period}</span>
                  </div>
                  <ul className="space-y-1.5 text-xs text-slate-700 list-disc list-inside">
                    {exp.detailedBullets.map((bullet, idx) => (
                      <li key={idx} className="leading-relaxed">{bullet}</li>
                    ))}
                  </ul>
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {exp.technologies.map((tech) => (
                      <Badge key={tech} variant="slate" size="sm">{tech}</Badge>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Education */}
          <div>
            <h2 className="text-xs font-bold tracking-wider text-slate-500 uppercase mb-3">Education</h2>
            <div className="flex flex-wrap items-start justify-between gap-2 text-xs">
              <div>
                <h3 className="font-bold text-slate-900 text-sm">{PERSONAL_DATA.education.degree}</h3>
                <p className="text-slate-600 font-medium">{PERSONAL_DATA.education.institution}, {PERSONAL_DATA.education.location}</p>
              </div>
              <div className="text-right">
                <span className="font-semibold text-slate-700">{PERSONAL_DATA.education.period}</span>
                <p className="text-blue-600 font-bold">CGPA: {PERSONAL_DATA.education.cgpa}</p>
              </div>
            </div>
          </div>

          {/* Key Skills */}
          <div>
            <h2 className="text-xs font-bold tracking-wider text-slate-500 uppercase mb-3">Technical Skills Matrix</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-200/80">
                <span className="font-bold text-slate-900">AI & LLM Systems</span>
                <p className="text-slate-600 mt-1">OpenAI, Gemini & Claude APIs, LangChain, Whisper ASR, RAG Systems, Hybrid OCR (PaddleOCR/Azure AI), Azure OpenAI, AWS Bedrock, GraphRAG, MCP</p>
              </div>
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-200/80">
                <span className="font-bold text-slate-900">Backend & Core Languages</span>
                <p className="text-slate-600 mt-1">FastAPI, Python, Java 8, Spring Boot, Spring MVC, RESTful Microservices, Next.js, React, ReportLab, Pydantic, SQLAlchemy</p>
              </div>
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-200/80">
                <span className="font-bold text-slate-900">Databases & Caching</span>
                <p className="text-slate-600 mt-1">PostgreSQL, pgvector (HNSW Indexing), MySQL, Spring Data JPA, Hibernate ORM, Redis, Schema Isolation, JSONB</p>
              </div>
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-200/80">
                <span className="font-bold text-slate-900">Automation & Tooling</span>
                <p className="text-slate-600 mt-1">Playwright, Postman, Swagger, Celery Task Queues, Docker, Git & GitHub, Maven, WebSockets</p>
              </div>
            </div>
          </div>

          {/* Certifications & Achievements */}
          <div>
            <h2 className="text-xs font-bold tracking-wider text-slate-500 uppercase mb-3">Certifications & Achievements</h2>
            <ul className="space-y-1 text-xs text-slate-700 list-disc list-inside">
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
