import { useState } from 'react';
import type { Project } from './types';
import { Navbar } from './components/layout/Navbar';
import { HeroSection } from './components/hero/HeroSection';
import { ExpertiseMarquee } from './components/marquee/ExpertiseMarquee';
import { FeaturedSystems } from './components/projects/FeaturedSystems';
import { ProjectCaseStudyModal } from './components/projects/ProjectCaseStudyModal';
import { TechnologyEcosystem } from './components/technology/TechnologyEcosystem';
import { ModernCareerEvolution } from './components/experience/ModernCareerEvolution';
import { ContactSection } from './components/contact/ContactSection';
import { Footer } from './components/layout/Footer';
import { ResumeModal } from './components/resume/ResumeModal';
import { PortfolioChatbot } from './components/chat/PortfolioChatbot';

export function App() {
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [isProjectModalOpen, setIsProjectModalOpen] = useState(false);

  const handleSelectProject = (project: Project) => {
    setSelectedProject(project);
    setIsProjectModalOpen(true);
  };

  const handleCloseProjectModal = () => {
    setIsProjectModalOpen(false);
  };

  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans selection:bg-blue-100 selection:text-blue-900">
      <div className={isResumeOpen ? 'print:hidden' : ''}>
        {/* Dynamic Navigation Bar */}
        <Navbar onOpenResume={() => setIsResumeOpen(true)} />

        {/* Main Content Sections */}
        <main>
          <HeroSection onOpenResume={() => setIsResumeOpen(true)} />
          <ExpertiseMarquee />
          <FeaturedSystems onSelectProject={handleSelectProject} />
          <TechnologyEcosystem />
          <ModernCareerEvolution />
          <ContactSection />
        </main>

        {/* Footer */}
        <Footer onOpenResume={() => setIsResumeOpen(true)} />
      </div>

      {/* Interactive Modals */}
      <ResumeModal
        isOpen={isResumeOpen}
        onClose={() => setIsResumeOpen(false)}
      />

      <ProjectCaseStudyModal
        project={selectedProject}
        isOpen={isProjectModalOpen}
        onClose={handleCloseProjectModal}
      />

      <PortfolioChatbot />
    </div>
  );
}

export default App;
