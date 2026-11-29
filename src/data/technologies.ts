export interface TechCategoryGroup {
  id: string;
  title: string;
  iconName: 'Brain' | 'Server' | 'Database' | 'Terminal';
  description: string;
  skills: string[];
}

export const TECH_STACK_GROUPS: TechCategoryGroup[] = [
  {
    id: 'ai-multimodal',
    title: 'AI, LLMs & Multimodal Systems',
    iconName: 'Brain',
    description: 'Production RAG pipelines, OCR extraction, and LLM agent tooling',
    skills: [
      'Python',
      'FastAPI',
      'Azure OpenAI',
      'AWS Bedrock',
      'LangChain',
      'GraphRAG',
      'MCP',
      'pgvector (HNSW)',
      'Whisper ASR',
      'PaddleOCR & PyMuPDF',
      'Prompt Engineering',
    ],
  },
  {
    id: 'backend-systems',
    title: 'Backend & Full-Stack Systems',
    iconName: 'Server',
    description: 'RESTful microservices, real-time streams, and async queues',
    skills: [
      'Java 8',
      'Spring Boot',
      'Spring Security & JWT',
      'RESTful APIs',
      'Spring MVC',
      'React',
      'Next.js',
      'ReportLab',
      'WebSockets & SSE',
      'Celery & Redis',
    ],
  },
  {
    id: 'data-cloud',
    title: 'Data Architecture & Cloud',
    iconName: 'Database',
    description: 'Relational schemas, tenant isolation, and containerized stacks',
    skills: [
      'PostgreSQL',
      'MySQL',
      'Multi-Tenant Schemas',
      'SQLAlchemy',
      'Hibernate ORM',
      'Spring Data JPA',
      'Docker',
      'Azure AI',
      'AWS',
    ],
  },
  {
    id: 'tooling-engineering',
    title: 'Testing, Automation & Tooling',
    iconName: 'Terminal',
    description: 'Browser automation, AST code parsing, and API workflows',
    skills: [
      'Git & GitHub',
      'Playwright',
      'Tree-sitter (AST)',
      'Postman & Swagger',
      'Maven',
      'TypeScript',
    ],
  },
];
