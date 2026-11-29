"""Idempotent schema setup and portfolio chunk ingestion for PostgreSQL."""

import psycopg
from app.config import get_settings

SCHEMA_SQL = """
CREATE TABLE IF NOT EXISTS portfolio_chunks (
    id SERIAL PRIMARY KEY,
    slug TEXT UNIQUE NOT NULL,
    category TEXT NOT NULL,
    title TEXT NOT NULL,
    content TEXT NOT NULL,
    search_vector tsvector GENERATED ALWAYS AS (
        setweight(to_tsvector('english', coalesce(title, '')), 'A') ||
        setweight(to_tsvector('english', coalesce(category, '')), 'B') ||
        setweight(to_tsvector('english', coalesce(content, '')), 'C')
    ) STORED,
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_portfolio_chunks_search
    ON portfolio_chunks USING GIN (search_vector);
"""

CHUNKS: list[tuple[str, str, str, str]] = [
    (
        "personal-profile",
        "personal",
        "Athavan V — Profile, Contact & Career Objective",
        (
            "Name: Athavan V. Title: AI Engineer. Location: Chennai, Tamil Nadu, India. "
            "Email: athavanvelmurugan@gmail.com. Phone: +91 7550326062. "
            "GitHub: https://github.com/Athavanvelmurugan. LinkedIn: https://linkedin.com/in/athavan-v. "
            "Portfolio: https://athavan-portfolio.vercel.app. "
            "Bio: AI Engineer specializing in LLM apps, RAG pipelines, backend architecture, and multi-tenant platforms. "
            "Career Objective: AI Engineer with hands-on full-stack experience shipping production applications that integrate "
            "LLM-powered features — AI chatbots, OCR-based document extraction, and AI-driven summarization/prediction — "
            "using Python, React, and PostgreSQL. Proven ability to build end-to-end AI-driven modules for video intelligence, "
            "healthcare, and enterprise platforms."
        ),
    ),
    (
        "personal-education-certs",
        "personal",
        "Education, Certifications & Engineering Metrics",
        (
            "Education: Bachelor of Engineering in Information Technology, Bharath Institute of Higher Education and Research, "
            "Tambaram, Tamil Nadu (Jul 2021 – May 2025), CGPA: 8.15 / 10. "
            "Metrics: Solved 300+ DSA problems on LeetCode, HackerRank, and GeeksforGeeks; shipped 3 AI systems end-to-end "
            "(Video AI, Clinical RAG, and Autonomous QA). "
            "Certifications: Java Programming & Spring Boot / Microservices (Udemy), SQL Advanced Certification (HackerRank), "
            "and Active GitHub Contributor."
        ),
    ),
    (
        "resume-experience-ai-engineer",
        "resume",
        "Work Experience — AI Engineer at Annular Technologies",
        (
            "Role: AI Engineer at Annular Technologies, Chennai, Tamil Nadu (Jan 2026 – Present, Current Role). "
            "Focus: Full-Stack AI Engineering, FastAPI & React Development, RAG & Vector Search Pipelines, "
            "LLM Integrations (Azure OpenAI / AWS Bedrock). "
            "Key Deliverables: Architect and ship production full-stack AI services pairing FastAPI backends and React frontends with LLM pipelines; "
            "design PostgreSQL schemas and pgvector HNSW indexes with strict tenant isolation; build multimodal ingestion pipelines combining "
            "Whisper ASR transcription with async Celery and Redis task queues; implement grounded RAG on Azure OpenAI and AWS Bedrock with semantic caching; "
            "establish automated QA infrastructure using Playwright and Tree-sitter AST analysis."
        ),
    ),
    (
        "resume-experience-java-intern",
        "resume",
        "Work Experience — Java Backend Developer Intern at Annular Technologies",
        (
            "Role: Java Backend Developer Intern at Annular Technologies, Chennai, Tamil Nadu (Nov 2025 – Dec 2025). "
            "Focus: Enterprise Spring Boot Backend Development, Authentication & RBAC Security, Payment Gateway & Async Email Integration, "
            "Database Modeling & Docker Deployment. "
            "Key Deliverables: Developed real-time enterprise backend using Spring Boot, Spring MVC, and PostgreSQL; "
            "implemented secure authentication and authorization with Spring Security, JWT, and Role-Based Access Control (RBAC); "
            "integrated Stripe payment gateway and Spring Email for automated transaction workflows; managed ORM with Spring Data JPA and Hibernate, "
            "and containerized services with Docker and Maven."
        ),
    ),
    (
        "project-remembers-health",
        "projects",
        "Project — Remembers Health Intelligence Platform",
        (
            "Remembers Health Intelligence Platform (Healthcare AI & RAG): Multi-tenant AI healthcare SaaS platform turning unstructured clinical reports "
            "into structured medical records and predictive AI insights. Tech stack: FastAPI, Python, PostgreSQL, SQLAlchemy, Azure AI, Azure OpenAI, RAG, OCR, "
            "Twilio WhatsApp, WebSockets, PaddleOCR, PyMuPDF, Redis. "
            "Highlights: Hybrid OCR pipeline (Azure AI Document Intelligence + PaddleOCR fallback + PyMuPDF) achieving 99.2% extraction accuracy in under 3.2s; "
            "longitudinal disease-risk analytics across Diabetes, Cardiology, Liver & Renal metrics; RAG-powered clinical assistant with semantic caching (65% token cost reduction) "
            "and auto-invalidation on new lab reports; schema-per-tenant PostgreSQL isolation with RBAC and JWT authentication. "
            "GitHub: Hosted under Athavan's GitHub profile https://github.com/Athavanvelmurugan (no separate project-specific repository URL is listed in the portfolio)."
        ),
    ),
    (
        "project-autonomous-qa",
        "projects",
        "Project — Autonomous AI Test Automation Platform",
        (
            "Autonomous AI Test Automation Platform (Autonomous AI & Agents): Self-healing QA platform that parses codebases, generates Playwright test suites, "
            "and repairs broken locators automatically. Tech stack: FastAPI, AWS Bedrock (Claude 3.5 Sonnet), GraphRAG, MCP (Model Context Protocol), "
            "Playwright, PostgreSQL, Redis, Celery, Tree-sitter AST, WebSockets. "
            "Highlights: AST & Tree-sitter Code Property Graph (CPG) parsing in < 450ms; automated Playwright Page Object Model (POM) & BDD script generation (10x faster); "
            "isolated headless browser execution with live DOM telemetry streaming; GraphRAG self-healing agent that repairs broken selectors with a 91.4% self-healing success rate "
            "and reduces test maintenance overhead by 75%. "
            "GitHub: Hosted under Athavan's GitHub profile https://github.com/Athavanvelmurugan (no separate project-specific repository URL is listed in the portfolio)."
        ),
    ),
    (
        "project-videoatlas-ai",
        "projects",
        "Project — VideoAtlas AI (VideoLearn)",
        (
            "VideoAtlas AI / VideoLearn (Multimodal AI & Video Intelligence): Transforms technical YouTube lectures into searchable knowledge, grounded RAG citations, "
            "and downloadable multilingual PDF e-books (Tamil, Hindi, English). Tech stack: FastAPI, Python, PostgreSQL, pgvector (HNSW 1536d), LangChain, Whisper ASR, "
            "Next.js 14, ReportLab, PyMuPDF, PIL, Redis, WebSockets, SSE. "
            "Highlights: 11-stage ingestion pipeline using yt-dlp and Whisper ASR; < 45ms semantic search over 1536d embeddings in pgvector HNSW; "
            "grounded RAG chatbot with multi-turn memory and timestamp citations linked to video playback; native ReportLab Video-to-Book PDF engine compiling e-books in < 8s. "
            "GitHub: Hosted under Athavan's GitHub profile https://github.com/Athavanvelmurugan (no separate project-specific repository URL is listed in the portfolio)."
        ),
    ),
    (
        "skills-ai-llm-multimodal",
        "skills",
        "Skills — AI, LLMs, RAG & Multimodal Systems",
        (
            "AI, LLM & Multimodal Skills: Python, FastAPI, Azure OpenAI, AWS Bedrock, Groq, LangChain, RAG (Retrieval-Augmented Generation), "
            "GraphRAG, Model Context Protocol (MCP), pgvector (HNSW vector indexing), Whisper ASR, PaddleOCR, PyMuPDF, Azure AI Document Intelligence, "
            "Prompt Engineering, Semantic Caching, OCR Document Extraction, LLM-powered Chatbots."
        ),
    ),
    (
        "skills-backend-fullstack",
        "skills",
        "Skills — Backend, Full-Stack & Real-Time Systems",
        (
            "Backend & Full-Stack Skills: Python, FastAPI, Java 8, Spring Boot, Spring MVC, Spring Security, JWT, RBAC, RESTful APIs & Microservices, "
            "React, Next.js, TypeScript, Tailwind CSS, ReportLab, WebSockets, Server-Sent Events (SSE), Celery, Redis, Stripe API."
        ),
    ),
    (
        "skills-data-cloud-tooling",
        "skills",
        "Skills — Databases, Cloud, DevOps & Testing Tooling",
        (
            "Data, Cloud & Tooling Skills: PostgreSQL, Neon, MySQL, Multi-Tenant Schemas, SQLAlchemy, Hibernate ORM, Spring Data JPA, "
            "Docker, Azure AI, AWS, Git & GitHub, Playwright, Tree-sitter (AST), Postman, Swagger, Maven, Data Structures & Algorithms (300+ problems solved)."
        ),
    ),
]


def main() -> None:
    settings = get_settings()
    with psycopg.connect(settings.database_url) as conn:
        with conn.cursor() as cur:
            cur.execute(SCHEMA_SQL)
            for slug, category, title, content in CHUNKS:
                cur.execute(
                    """
                    INSERT INTO portfolio_chunks (slug, category, title, content)
                    VALUES (%s, %s, %s, %s)
                    ON CONFLICT (slug) DO UPDATE SET
                        category = EXCLUDED.category,
                        title = EXCLUDED.title,
                        content = EXCLUDED.content,
                        updated_at = NOW()
                    """,
                    (slug, category, title, content),
                )
            conn.commit()
            cur.execute("SELECT count(*) FROM portfolio_chunks")
            total = cur.fetchone()[0]
    print(f"Ingestion complete. Total chunks in portfolio_chunks: {total}")


if __name__ == "__main__":
    main()

