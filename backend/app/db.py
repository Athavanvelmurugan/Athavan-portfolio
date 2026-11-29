import re
from dataclasses import dataclass
from psycopg_pool import ConnectionPool


@dataclass(frozen=True)
class RetrievedChunk:
    """Single portfolio chunk returned from PostgreSQL."""

    slug: str
    category: str
    title: str
    content: str
    score: float


_STOPWORDS = {
    "a", "an", "the", "is", "are", "was", "were", "be", "been", "being",
    "in", "on", "at", "to", "for", "of", "with", "by", "from", "as",
    "about", "what", "which", "who", "whom", "whose", "where", "when",
    "why", "how", "do", "does", "did", "can", "could", "would", "should",
    "has", "have", "had", "his", "her", "he", "she", "they", "them",
    "me", "my", "you", "your", "tell", "give", "show", "list", "explain",
    "describe", "more", "some", "any", "all", "and", "or", "but", "it",
    "its", "this", "that", "these", "those", "athavan", "v",
}

_BROAD_PORTFOLIO_HINTS = {
    "athavan", "portfolio", "resume", "cv", "background", "profile",
    "overview", "summary", "bio", "introduce", "introduction", "yourself",
    "experience", "career", "work", "job", "projects", "project", "skills",
    "skill", "tech", "stack", "education", "contact", "email", "phone",
    "github", "linkedin", "certifications", "certification",
}

_CONTACT_LINK_HINTS = {
    "github", "linkedin", "email", "phone", "contact", "link", "url",
    "repo", "repository", "portfolio", "whatsapp",
}


def create_pool(database_url: str) -> ConnectionPool:
    """Create a small, Neon/Render-friendly PostgreSQL connection pool."""
    return ConnectionPool(
        conninfo=database_url,
        min_size=0,
        max_size=3,
        timeout=10.0,
        open=False,
    )


def _extract_keywords(query: str) -> list[str]:
    tokens = re.findall(r"[a-zA-Z0-9\+\#\.]{2,}", query.lower())
    seen: set[str] = set()
    keywords: list[str] = []
    for tok in tokens:
        if tok not in _STOPWORDS and tok not in seen:
            seen.add(tok)
            keywords.append(tok)
    return keywords[:8]


def _is_broad_portfolio_query(query: str) -> bool:
    tokens = set(re.findall(r"[a-zA-Z0-9]+", query.lower()))
    return bool(tokens & _BROAD_PORTFOLIO_HINTS)


def retrieve_chunks(pool: ConnectionPool, query: str, limit: int = 5) -> list[RetrievedChunk]:
    """Retrieve the most relevant portfolio chunks using PostgreSQL FTS + keyword matching."""
    keywords = _extract_keywords(query)
    broad_query = _is_broad_portfolio_query(query)

    with pool.connection() as conn:
        with conn.cursor() as cur:
            # 1. Primary Full-Text Search (ts_rank_cd) + exact substring boost
            fts_query = " OR ".join(keywords) if keywords else query
            cur.execute(
                """
                SELECT
                    slug,
                    category,
                    title,
                    content,
                    ts_rank_cd(search_vector, websearch_to_tsquery('english', %s)) AS rank
                FROM portfolio_chunks
                WHERE search_vector @@ websearch_to_tsquery('english', %s)
                ORDER BY rank DESC, id ASC
                LIMIT %s
                """,
                (fts_query, fts_query, limit),
            )
            rows = cur.fetchall()
            results: dict[str, RetrievedChunk] = {}
            for slug, category, title, content, rank in rows:
                results[slug] = RetrievedChunk(
                    slug=slug,
                    category=category,
                    title=title,
                    content=content,
                    score=float(rank or 0.1),
                )

            # 2. Keyword ILIKE fallback for exact tech tokens (e.g., pgvector, MCP, FastAPI, CGPA)
            if len(results) < limit and keywords:
                like_clauses = " OR ".join(["(title ILIKE %s OR content ILIKE %s)"] * len(keywords))
                params: list[str | int] = []
                for kw in keywords:
                    pattern = f"%{kw}%"
                    params.extend([pattern, pattern])
                params.append(limit)

                cur.execute(
                    f"""
                    SELECT slug, category, title, content
                    FROM portfolio_chunks
                    WHERE {like_clauses}
                    ORDER BY id ASC
                    LIMIT %s
                    """,
                    params,
                )
                for slug, category, title, content in cur.fetchall():
                    if slug not in results:
                        results[slug] = RetrievedChunk(
                            slug=slug,
                            category=category,
                            title=title,
                            content=content,
                            score=0.05,
                        )

            # 3. Guarantee personal-profile chunk when user asks for links/contact/GitHub
            query_tokens = set(re.findall(r"[a-zA-Z0-9]+", query.lower()))
            if query_tokens & _CONTACT_LINK_HINTS and "personal-profile" not in results:
                cur.execute(
                    """
                    SELECT slug, category, title, content
                    FROM portfolio_chunks
                    WHERE slug = 'personal-profile'
                    LIMIT 1
                    """
                )
                row = cur.fetchone()
                if row:
                    slug, category, title, content = row
                    results[slug] = RetrievedChunk(
                        slug=slug,
                        category=category,
                        title=title,
                        content=content,
                        score=0.5,
                    )

            # 4. Broad portfolio fallback (e.g., "Tell me about Athavan")
            if len(results) < 2 and broad_query:
                cur.execute(
                    """
                    SELECT slug, category, title, content
                    FROM portfolio_chunks
                    WHERE category IN ('personal', 'resume', 'projects', 'skills')
                    ORDER BY
                        CASE category
                            WHEN 'personal' THEN 1
                            WHEN 'resume' THEN 2
                            WHEN 'projects' THEN 3
                            WHEN 'skills' THEN 4
                            ELSE 5
                        END,
                        id ASC
                    LIMIT %s
                    """,
                    (limit,),
                )
                for slug, category, title, content in cur.fetchall():
                    if slug not in results:
                        results[slug] = RetrievedChunk(
                            slug=slug,
                            category=category,
                            title=title,
                            content=content,
                            score=0.02,
                        )

    ranked = sorted(results.values(), key=lambda c: c.score, reverse=True)
    return ranked[:limit]

