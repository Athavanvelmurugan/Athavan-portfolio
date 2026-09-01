import type { BuildStep } from '../types';

export const HOW_I_BUILD_SYSTEMS_STEPS: BuildStep[] = [
  {
    number: '01',
    title: 'UNDERSTAND',
    subtitle: 'Domain Boundaries & Real Business Needs',
    description: 'Understand the core business problem before choosing technology. Define system boundaries, data governance requirements, scalability metrics, and end-user goals.',
    visualNodes: ['Business Problem', 'Requirements', 'System Scope'],
    visualFlow: [
      { from: 'Business Problem', to: 'Requirements' },
      { from: 'Requirements', to: 'System Scope' },
    ],
    keyActions: [
      'Deconstruct domain requirements and identify multi-tenant isolation constraints.',
      'Establish technical viability for AI/LLM integration vs traditional deterministic algorithms.',
      'Define clear latency, accuracy, security, and compliance SLA baselines.',
    ],
  },
  {
    number: '02',
    title: 'DESIGN',
    subtitle: 'Scalable Architecture & Contracts',
    description: 'Break the problem into scalable, maintainable components. Design clean database schemas, metadata inheritance algorithms, vector retrieval pipelines, and API contracts.',
    visualNodes: ['Architecture', 'Database', 'API Contracts', 'Security'],
    visualFlow: [
      { from: 'Architecture', to: 'Database' },
      { from: 'Database', to: 'API Contracts' },
      { from: 'API Contracts', to: 'Security' },
    ],
    keyActions: [
      'Architect schema isolation patterns (PostgreSQL schema-per-tenant, closure tables, JSONB metadata).',
      'Specify OpenAPI schemas, Pydantic type models, and WebSocket event telemetry protocols.',
      'Plan RAG embedding pipelines, prompt templates, and vector store caching layers.',
    ],
  },
  {
    number: '03',
    title: 'BUILD',
    subtitle: 'Decoupled End-to-End Implementation',
    description: 'Build complete systems with strong separation of concerns. Implement resilient FastAPI/Spring Boot services, interactive React UIs, and autonomous LLM agents.',
    visualNodes: ['Backend', 'Frontend', 'AI Engine'],
    visualFlow: [
      { from: 'Backend', to: 'AI Engine' },
      { from: 'AI Engine', to: 'Frontend' },
    ],
    keyActions: [
      'Develop async REST and WebSocket APIs backed by SQLAlchemy and PostgreSQL.',
      'Implement LLM orchestrations using Azure OpenAI, AWS Bedrock, GraphRAG, and MCP agents.',
      'Integrate hybrid OCR parsers (PaddleOCR + Azure AI) and Playwright automation engines.',
    ],
  },
  {
    number: '04',
    title: 'OPTIMIZE',
    subtitle: 'Production Readiness & Observability',
    description: 'Improve reliability, security, and production performance. Implement semantic query caching, worker pool concurrency, automated self-healing loops, and error logging.',
    visualNodes: ['Performance', 'Caching', 'Observability', 'Error Handling'],
    visualFlow: [
      { from: 'Performance', to: 'Caching' },
      { from: 'Caching', to: 'Observability' },
      { from: 'Observability', to: 'Error Handling' },
    ],
    keyActions: [
      'Implement Redis vector caching and automatic cache invalidation triggers.',
      'Containerize application microservices and background Celery task workers with Docker.',
      'Add comprehensive logging, trace captures, and automated error recovery handlers.',
    ],
  },
  {
    number: '05',
    title: 'EVOLVE',
    subtitle: 'Data-Driven Continuous Improvement',
    description: 'Continuously evolve the system based on empirical data, model evaluation metrics, test execution feedback, and real-world usage patterns.',
    visualNodes: ['Feedback', 'Analysis', 'Improvement'],
    visualFlow: [
      { from: 'Feedback', to: 'Analysis' },
      { from: 'Analysis', to: 'Improvement' },
    ],
    keyActions: [
      'Evaluate RAG retrieval precision, context relevance, and LLM prompt token costs.',
      'Analyze failure telemetry to train self-healing QA agents on historical repair diffs.',
      'Iterate on feature capability without disrupting existing multi-tenant institution workflows.',
    ],
  },
];
