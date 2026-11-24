import type { MetricItem } from '../types';

export const PERSONAL_DATA = {
  name: 'Athavan V',
  title: 'AI Engineer',
  location: 'Chennai, Tamil Nadu, India',
  phone: '+91 7550326062',
  email: 'athavanvelmurugan@gmail.com',
  github: 'https://github.com/Athavanvelmurugan',
  linkedin: 'https://linkedin.com/in/athavan-v',
  whatsapp: 'https://wa.me/917550326062?text=Hi%20Athavan%2C%20I%20visited%20your%20portfolio%20and%20would%20like%20to%20connect%20with%20you.',
  
  tagline: 'I build intelligent systems that solve real-world problems.',
  bio: 'AI Engineer specializing in LLM applications, RAG systems, backend architecture, multi-tenant platforms, and intelligent automation.',
  
  philosophy: `Software development is not just about writing code; it is about understanding complex domain boundaries, establishing robust architectural patterns, and building resilient data pipelines. Every system I build balances performance, security, maintainability, and measurable AI-driven impact.`,

  careerObjective: `AI Engineer with hands-on full-stack experience shipping production applications that integrate LLM-powered features — AI chatbots, OCR-based document extraction, and AI-driven summarization/prediction — using Python, React, and PostgreSQL. Proven ability to build end-to-end AI-driven modules for video intelligence, healthcare, and enterprise platforms.`,

  education: {
    degree: 'Bachelor of Engineering – Information Technology',
    institution: 'Bharath Institute of Higher Education and Research',
    location: 'Tambaram, Tamil Nadu',
    period: 'Jul 2021 – May 2025',
    cgpa: '8.15 / 10',
  },

  certifications: [
    'Java Programming & Spring Boot / Microservices (Udemy)',
    'SQL Advanced Certification (HackerRank)',
    'Active GitHub Contributor & Open Source Builder',
  ],

  rotatingKeywords: [
    'intelligent',
    'scalable',
    'autonomous',
    'AI-powered',
    'production-ready',
  ],

  expertiseTicker: [
    'AI SYSTEMS',
    'RAG PIPELINES',
    'LLM INTEGRATION',
    'BACKEND ARCHITECTURE',
    'INTELLIGENT AUTOMATION',
    'MULTIMODAL VIDEO INTELLIGENCE',
    'FASTAPI & SPRING BOOT',
    'AZURE OPENAI & AWS BEDROCK',
  ],
};

export const ENGINEERING_METRICS: MetricItem[] = [
  {
    value: '300+',
    label: 'DSA Problems Solved',
    sublabel: 'LeetCode, HackerRank, GFG',
    description: 'Demonstrated algorithmic rigor, data structures expertise, and optimal spatial & temporal complexity analysis.',
  },
  {
    value: 'AI',
    label: 'LLM & RAG Systems',
    sublabel: 'Azure OpenAI & AWS Bedrock',
    description: 'Architected vector search, context retrieval, GraphRAG knowledge graphs, and hybrid OCR extraction workflows.',
  },
  {
    value: '3+',
    label: 'Major Production Systems',
    sublabel: 'Video AI, Healthcare, Self-Healing QA',
    description: 'Production AI systems shipped with multimodal pipelines, RAG with pgvector HNSW search, and GraphRAG self-healing loops.',
  },
  {
    value: 'Backend',
    label: 'FastAPI + Spring Boot',
    sublabel: 'Python & Java Ecosystem',
    description: 'High-concurrency microservices, WebSockets, background queue management, and PostgreSQL optimization.',
  },
];
