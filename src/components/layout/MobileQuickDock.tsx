import React from 'react';
import { motion } from 'framer-motion';
import { FileText, MessageCircle, ArrowUpRight, FolderGit2 } from 'lucide-react';
import { PERSONAL_DATA } from '../../data/personal';

interface MobileQuickDockProps {
  onOpenResume: () => void;
}

export const MobileQuickDock: React.FC<MobileQuickDockProps> = ({ onOpenResume }) => {
  return (
    <motion.aside
      initial={{ y: 80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1], delay: 0.3 }}
      className="fixed bottom-4 left-3 right-3 z-40 lg:hidden flex items-center justify-between gap-1.5 p-1.5 bg-slate-950/90 text-white backdrop-blur-xl border border-white/15 rounded-2xl shadow-2xl shadow-black/40"
      aria-label="Mobile Quick Actions"
    >
      {/* 1. Quick Jump to Projects */}
      <a
        href="#projects"
        className="flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-xs font-medium text-slate-300 hover:text-white hover:bg-white/10 transition-colors"
      >
        <FolderGit2 className="w-3.5 h-3.5 text-blue-400" />
        <span>Work</span>
      </a>

      {/* 2. Direct Resume View (Primary Action) */}
      <motion.button
        whileTap={{ scale: 0.95 }}
        onClick={onOpenResume}
        className="flex-1 flex items-center justify-center gap-1.5 px-3.5 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-xl text-xs font-bold shadow-md shadow-blue-600/30 transition-all cursor-pointer"
      >
        <FileText className="w-3.5 h-3.5" />
        <span>Resume</span>
      </motion.button>

      {/* 3. Instant WhatsApp Connect */}
      <a
        href={PERSONAL_DATA.whatsapp}
        target="_blank"
        rel="noreferrer"
        className="flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold text-emerald-400 hover:text-emerald-300 hover:bg-emerald-950/40 transition-colors"
      >
        <MessageCircle className="w-3.5 h-3.5" />
        <span>Chat</span>
        <ArrowUpRight className="w-3 h-3 opacity-70 -ml-0.5" />
      </a>
    </motion.aside>
  );
};