export interface ArchitectureNode {
  id: string;
  label: string;
  sublabel?: string;
  type?: 'input' | 'process' | 'engine' | 'storage' | 'output' | 'ai';
  connections?: string[];
}

export interface ProjectArchitecture {
  nodes: ArchitectureNode[];
  connections: { from: string; to: string; label?: string }[];
}

export interface KeyDecision {
  title: string;
  context: string;
  decision: string;
  rationale: string;
}

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  shortDescription: string;
  fullDescription: string;
  technologies: string[];
  category: string;
  tagline: string;
  highlights: string[];
  architectureFlow: ProjectArchitecture;
  problemStatement: string;
  systemArchitectureDoc: string;
  engineeringApproach: string[];
  technicalChallenges: { challenge: string; solution: string }[];
  solutionDetails: string;
  keyDecisions: KeyDecision[];
  impactMetrics: { label: string; value: string }[];
  liveSimType?: 'health' | 'test-auto' | 'videoatlas' | 'erp';
}

export interface ExperienceItem {
  id: string;
  title: string;
  company: string;
  location: string;
  period: string;
  isCurrent: boolean;
  focus: string[];
  projects: string[];
  detailedBullets: string[];
  technologies: string[];
}

export interface TechItem {
  id: string;
  name: string;
  category: 'AI & LLM' | 'AI Architecture' | 'Backend' | 'Data' | 'Automation';
  usedFor: string;
  relevantProjects: string[];
  engineeringPurpose: string;
  experienceLevel: string;
  iconName: string;
}

export interface BuildStep {
  number: string;
  title: string;
  subtitle: string;
  description: string;
  visualNodes: string[];
  visualFlow: { from: string; to: string }[];
  keyActions: string[];
}

export interface MetricItem {
  value: string;
  label: string;
  sublabel: string;
  description: string;
}
