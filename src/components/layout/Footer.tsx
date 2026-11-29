import React from 'react';
import { PERSONAL_DATA } from '../../data/personal';
import { LinkedinIcon, GithubIcon, WhatsAppIcon } from '../ui/SocialIcons';
import { ArrowUp, Terminal, MapPin, FileText } from 'lucide-react';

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

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 pb-8 border-b border-slate-800/80">
          
          {/* Brand & Engineering Bio */}
          <div className="space-y-3 max-w-lg">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-blue-600 flex items-center justify-center text-white shadow-md shadow-blue-600/30">
                <Terminal className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-base font-extrabold text-white tracking-tight">{PERSONAL_DATA.name}</h3>
                <p className="text-xs text-blue-400 font-mono font-semibold">{PERSONAL_DATA.title}</p>
              </div>
            </div>

            <p className="text-xs text-slate-400 leading-relaxed font-normal">
              {PERSONAL_DATA.bio}
            </p>

            <div className="flex items-center gap-2 text-xs text-slate-400 font-mono">
              <MapPin className="w-3.5 h-3.5 text-slate-500" />
              <span>{PERSONAL_DATA.location}</span>
            </div>
          </div>

          {/* Quick Connect Channels (3 primary links + Resume) */}
          <div className="flex flex-wrap items-center gap-3">
            <a
              href={PERSONAL_DATA.whatsapp}
              target="_blank"
              rel="noreferrer"
              className="min-h-[44px] flex items-center gap-2 px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-200 hover:text-white transition-all text-xs font-medium"
            >
              <WhatsAppIcon className="w-4 h-4 text-emerald-400" />
              <span>WhatsApp</span>
            </a>

            <a
              href={PERSONAL_DATA.linkedin}
              target="_blank"
              rel="noreferrer"
              className="min-h-[44px] flex items-center gap-2 px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-200 hover:text-white transition-all text-xs font-medium"
            >
              <LinkedinIcon className="w-4 h-4 text-blue-400" />
              <span>LinkedIn</span>
            </a>

            <a
              href={PERSONAL_DATA.github}
              target="_blank"
              rel="noreferrer"
              className="min-h-[44px] flex items-center gap-2 px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-200 hover:text-white transition-all text-xs font-medium"
            >
              <GithubIcon className="w-4 h-4 text-slate-300" />
              <span>GitHub</span>
            </a>

            {onOpenResume && (
              <button
                onClick={onOpenResume}
                className="min-h-[44px] flex items-center gap-2 px-3.5 py-2 rounded-xl bg-blue-600/20 hover:bg-blue-600/30 border border-blue-500/30 text-blue-300 text-xs font-semibold transition-all cursor-pointer"
              >
                <FileText className="w-4 h-4 text-blue-400" />
                <span>Resume</span>
              </button>
            )}
          </div>

        </div>

        {/* Bottom Copyright Bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 font-mono">
          <p>© 2026 {PERSONAL_DATA.name}. Built with React, TypeScript & Framer Motion.</p>
          
          <button
            onClick={scrollToTop}
            className="min-h-[44px] flex items-center gap-1.5 px-4 py-2 rounded-full bg-slate-900 hover:bg-slate-800 text-slate-300 transition-colors border border-slate-800 cursor-pointer text-xs"
          >
            <span>Back to Top</span>
            <ArrowUp className="w-3.5 h-3.5 text-blue-400" />
          </button>
        </div>

      </div>
    </footer>
  );
};
