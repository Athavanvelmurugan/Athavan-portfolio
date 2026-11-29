import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Terminal, FileText, Menu, X } from 'lucide-react';
import { Button } from '../ui/Button';

interface NavbarProps {
  onOpenResume: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenResume }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    const sections = ['hero', 'projects', 'skills', 'experience', 'contact'];

    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);

      // Edge case: if user scrolled to bottom of page
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 60) {
        setActiveSection('contact');
        return;
      }

      const headerOffset = 140; // Target offset from top of viewport
      let currentActive = 'hero';

      for (const sectionId of sections) {
        const element = document.getElementById(sectionId);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= headerOffset) {
            currentActive = sectionId;
          }
        }
      }

      setActiveSection(currentActive);
    };

    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '');
      if (hash && sections.includes(hash)) {
        setActiveSection(hash);
      }
    };

    // Initialize from URL hash if present
    handleHashChange();

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('hashchange', handleHashChange);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('hashchange', handleHashChange);
    };
  }, []);

  const navLinks = [
    { name: 'Home', href: '#hero', id: 'hero' },
    { name: 'Projects', href: '#projects', id: 'projects' },
    { name: 'Skills', href: '#skills', id: 'skills' },
    { name: 'Journey', href: '#experience', id: 'experience' },
    { name: 'Contact', href: '#contact', id: 'contact' },
  ];

  const handleLogoOrHomeClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string, closeDrawer = false) => {
    e.preventDefault();
    setActiveSection(id);
    if (closeDrawer) {
      setMobileMenuOpen(false);
    }
    window.history.replaceState(null, '', `#${id}`);

    const scrollTarget = () => {
      if (id === 'hero') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    };

    if (closeDrawer) {
      // Wait one tick after closing mobile drawer so Framer Motion collapse does not cancel smooth scroll
      window.setTimeout(scrollTarget, 40);
    } else {
      scrollTarget();
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-colors duration-150 ${
        isScrolled || mobileMenuOpen
          ? 'bg-white border-b border-slate-200/80 shadow-xs py-3.5'
          : 'bg-white/90 py-4 sm:py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <a
            href="#hero"
            onClick={(e) => handleLogoOrHomeClick(e, 'hero')}
            className="min-h-[44px] flex items-center gap-2.5 group cursor-pointer"
          >
            <div className="w-9 h-9 rounded-xl bg-blue-600 flex items-center justify-center text-white shadow-sm transition-transform duration-200 group-hover:scale-105">
              <Terminal className="w-4 h-4" />
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-slate-900 tracking-tight text-base group-hover:text-blue-600 transition-colors">
                Athavan V
              </span>
              <span className="text-xs font-semibold tracking-wider text-slate-500 uppercase -mt-0.5">
                AI Engineer
              </span>
            </div>
          </a>

          {/* Desktop Nav Links with Scrolltide Gliding Active Pill */}
          <nav className="hidden md:flex items-center gap-1 bg-slate-100/90 p-1 rounded-full border border-slate-200/80 shadow-inner">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={(e) => handleLogoOrHomeClick(e, link.id)}
                  className={`relative min-h-[44px] lg:min-h-0 inline-flex items-center px-4 py-2 rounded-full text-xs font-medium transition-colors duration-200 select-none ${
                    isActive
                      ? 'text-blue-600 font-bold'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {/* Gliding Pill Indicator */}
                  {isActive && (
                    <motion.span
                      layoutId="active-nav-pill"
                      className="absolute inset-0 rounded-full bg-white shadow-xs border border-slate-200/70"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10">{link.name}</span>
                </a>
              );
            })}
          </nav>

          {/* Right Action: Resume Button */}
          <div className="hidden md:flex items-center gap-3">
            <Button
              variant="outline"
              size="sm"
              className="min-h-[44px] lg:min-h-0"
              iconLeft={<FileText className="w-3.5 h-3.5 text-blue-600" />}
              onClick={onOpenResume}
            >
              View Resume
            </Button>
          </div>

          {/* Mobile Menu Toggle Button */}
          <div className="flex md:hidden items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={onOpenResume}
              className="min-h-[44px] min-w-[44px] text-xs px-3 py-2"
            >
              CV
            </Button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center p-2 text-slate-700 hover:text-slate-900 hover:bg-slate-100 rounded-xl transition-colors cursor-pointer"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="md:hidden bg-white border-b border-slate-200 px-4 pt-3 pb-6 mt-3 shadow-lg max-h-[calc(100vh-5rem)] overflow-y-auto"
          >
            <div className="flex flex-col gap-2">
              {navLinks.map((link) => (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={(e) => handleLogoOrHomeClick(e, link.id, true)}
                  className={`min-h-[44px] flex items-center px-4 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                    activeSection === link.id
                      ? 'bg-blue-50 text-blue-700 font-semibold border border-blue-200/60'
                      : 'text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  {link.name}
                </a>
              ))}
              <div className="pt-2 border-t border-slate-100 mt-1">
                <Button
                  variant="primary"
                  size="md"
                  className="w-full min-h-[44px] justify-center"
                  iconLeft={<FileText className="w-4 h-4" />}
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenResume();
                  }}
                >
                  View Resume
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
