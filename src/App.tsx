import { useState } from 'react';
import type { Project } from './types';
import { Navbar } from './components/layout/Navbar';
import { HeroSection } from './components/hero/HeroSection';
import { ExpertiseMarquee } from './components/marquee/ExpertiseMarquee';
import { FeaturedSystems } from './components/projects/FeaturedSystems';
import { ProjectCaseStudyModal } from './components/projects/ProjectCaseStudyModal';
import { HowIBuildSystems } from './components/architecture/HowIBuildSystems';
import { TechnologyEcosystem } from './components/technology/TechnologyEcosystem';
import { ModernCareerEvolution } from './components/experience/ModernCareerEvolution';
import { AboutSystemsThinking } from './components/about/AboutSystemsThinking';
import { ContactSection } from './components/contact/ContactSection';
import { Footer } from './components/layout/Footer';
import { MobileQuickDock } from './components/layout/MobileQuickDock';
import { ResumeModal } from './components/resume/ResumeModal';

export function App() {
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans selection:bg-blue-100 selection:text-blue-900">
      {/* Dynamic Navigation Bar */}
      <Navbar onOpenResume={() => setIsResumeOpen(true)} />

      {/* Main Content Sections */}
      <main>
        <HeroSection onOpenResume={() => setIsResumeOpen(true)} />
        <ExpertiseMarquee />
        <FeaturedSystems onSelectProject={(project) => setSelectedProject(project)} />
        <HowIBuildSystems />
        <TechnologyEcosystem />
        <ModernCareerEvolution />
        <AboutSystemsThinking />
        <ContactSection />
      </main>

      {/* Footer */}
      <Footer onOpenResume={() => setIsResumeOpen(true)} />

      {/* Mobile Sticky Quick-Action Dock */}
      <MobileQuickDock onOpenResume={() => setIsResumeOpen(true)} />

      {/* Interactive Modals */}
      <ResumeModal
        isOpen={isResumeOpen}
        onClose={() => setIsResumeOpen(false)}
      />

      <ProjectCaseStudyModal
        project={selectedProject}
        isOpen={!!selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}

export default App;
