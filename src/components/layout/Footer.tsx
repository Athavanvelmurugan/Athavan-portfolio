import React from 'react';
import { PERSONAL_DATA } from '../../data/personal';
import { LinkedinIcon, GithubIcon, WhatsAppIcon } from '../ui/SocialIcons';
import { ArrowUp, Terminal, Phone, MapPin } from 'lucide-react';

interface FooterProps {
  onOpenResume?: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenResume }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-slate-950 text-white border-t border-slate-800/80 relative overflow-hidden bg-tech-dots">
      {/* Background ambient lighting */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-blue-600/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 sm:pt-16 pb-24 sm:pb-12">
        
        {/* Main 4-Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-slate-800/80">
          
          {/* Column 1: Brand & Engineering Vision (5 cols) */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-blue-600 flex items-center justify-center text-white shadow-md shadow-blue-600/30">
                <Terminal className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-lg font-extrabold text-white tracking-tight">{PERSONAL_DATA.name}</h3>
                <p className="text-xs text-blue-400 font-mono font-semibold">{PERSONAL_DATA.title}</p>
              </div>
            </div>

            <p className="text-xs text-slate-400 leading-relaxed max-w-md font-normal">
              {PERSONAL_DATA.bio}
            </p>

            <div className="pt-2 flex items-center gap-3 text-xs text-slate-400">
              <span className="flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-slate-500" /> {PERSONAL_DATA.location}
              </span>
              <span>•</span>
              <span className="flex items-center gap-1 text-slate-300">
                <Phone className="w-3.5 h-3.5 text-slate-500" /> {PERSONAL_DATA.phone}
              </span>
            </div>
          </div>

          {/* Column 2: Navigation & Systems (2 cols) */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-xs font-mono font-bold tracking-wider text-slate-300 uppercase">
              Navigation
            </h4>
            <ul className="space-y-2 text-xs text-slate-400 font-medium">
              <li>
                <a href="#hero" className="hover:text-blue-400 transition-colors">01. Home & Hero</a>
              </li>
              <li>
                <a href="#projects" className="hover:text-blue-400 transition-colors">02. Featured Projects</a>
              </li>
              <li>
                <a href="#systems" className="hover:text-blue-400 transition-colors">03. Systems Topology</a>
              </li>
              <li>
                <a href="#experience" className="hover:text-blue-400 transition-colors">04. Career Journey</a>
              </li>
              <li>
                <a href="#about" className="hover:text-blue-400 transition-colors">05. About & Philosophy</a>
              </li>
            </ul>
          </div>

          {/* Column 3: Core Technology Stack (2 cols) */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-xs font-mono font-bold tracking-wider text-slate-300 uppercase">
              Architecture
            </h4>
            <ul className="space-y-2 text-xs text-slate-400 font-medium">
              <li className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-500" /> Python & FastAPI
              </li>
              <li className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-500" /> Azure OpenAI & Bedrock
              </li>
              <li className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-500" /> GraphRAG & MCP Agents
              </li>
              <li className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-500" /> Multi-Tenant PostgreSQL
              </li>
              <li className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-500" /> Playwright Telemetry
              </li>
            </ul>
          </div>

          {/* Column 4: Quick Contact Channels (3 cols) */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-mono font-bold tracking-wider text-slate-300 uppercase">
              Connect & Reach
            </h4>
            
            <div className="flex flex-col gap-2 text-xs font-medium">
              <a
                href={PERSONAL_DATA.whatsapp}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 p-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-200 hover:text-white transition-all group"
              >
                <WhatsAppIcon className="w-4 h-4 text-emerald-400 group-hover:scale-110 transition-transform" />
                <span>WhatsApp Direct (+91 7550326062)</span>
              </a>

              <a
                href={PERSONAL_DATA.linkedin}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 p-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-200 hover:text-white transition-all group"
              >
                <LinkedinIcon className="w-4 h-4 text-blue-400 group-hover:scale-110 transition-transform" />
                <span>LinkedIn Profile</span>
              </a>

              <a
                href={PERSONAL_DATA.github}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 p-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-200 hover:text-white transition-all group"
              >
                <GithubIcon className="w-4 h-4 text-slate-300 group-hover:scale-110 transition-transform" />
                <span>GitHub Repositories</span>
              </a>

              {onOpenResume && (
                <button
                  onClick={onOpenResume}
                  className="flex items-center gap-2 p-2.5 rounded-xl bg-blue-600/20 hover:bg-blue-600/30 border border-blue-500/30 text-blue-300 font-semibold transition-all cursor-pointer text-left"
                >
                  <Terminal className="w-4 h-4 text-blue-400" />
                  <span>View Verified Curriculum Vitae</span>
                </button>
              )}
            </div>
          </div>

        </div>

        {/* Bottom Copyright Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 font-mono">
          <p>© 2026 {PERSONAL_DATA.name}. All rights reserved.</p>
          
          <div className="flex items-center gap-4">
            <span>Built with Next.js, TypeScript & Framer Motion</span>
            <button
              onClick={scrollToTop}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-900 hover:bg-slate-800 text-slate-300 transition-colors border border-slate-800 cursor-pointer"
            >
              <span>Back to Top</span>
              <ArrowUp className="w-3.5 h-3.5 text-blue-400" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
};
