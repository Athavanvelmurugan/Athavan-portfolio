"""Unit tests for follow-up intent preservation, retrieval, and anti-embellishment."""

import json
import unittest
from fastapi.testclient import TestClient

from app.config import get_settings
from app.db import create_pool, retrieve_chunks
from app.main import app
from app.prompts import OFF_TOPIC_REPLY


def _parse_sse(text: str) -> str:
    parts: list[str] = []
    for line in text.splitlines():
        if line.startswith("data: "):
            evt = json.loads(line[6:])
            if evt.get("type") == "delta":
                parts.append(evt["content"])
    return "".join(parts)


class ChatFollowUpTests(unittest.TestCase):
    def test_retrieval_includes_personal_profile_for_link_followup(self) -> None:
        settings = get_settings()
        pool = create_pool(settings.database_url)
        pool.open()
        try:
            chunks = retrieve_chunks(pool, "can you give me his github link VideoAtlas", limit=5)
            slugs = {c.slug for c in chunks}
            self.assertIn("project-videoatlas-ai", slugs)
            self.assertIn("personal-profile", slugs)
        finally:
            pool.close()

    def test_github_link_followup_videoatlas(self) -> None:
        with TestClient(app) as client:
            resp = client.post(
                "/api/chat",
                json={
                    "message": "VideoAtlas",
                    "history": [
                        {"role": "user", "content": "can you give me his github link"},
                        {
                            "role": "assistant",
                            "content": (
                                "You can explore Athavan V's projects on his GitHub profile: "
                                "https://github.com/Athavanvelmurugan. Would you like a link for a specific project?"
                            ),
                        },
                    ],
                },
            )
            self.assertEqual(resp.status_code, 200)
            answer = _parse_sse(resp.text)
            self.assertIn("https://github.com/Athavanvelmurugan", answer)

    def test_no_embellished_github_claims(self) -> None:
        with TestClient(app) as client:
            resp = client.post(
                "/api/chat",
                json={"message": "can you give me his github link", "history": []},
            )
            self.assertEqual(resp.status_code, 200)
            answer = _parse_sse(resp.text)
            self.assertIn("https://github.com/Athavanvelmurugan", answer)
            self.assertNotIn("PR reviews", answer)
            self.assertNotIn("issue handling", answer)

    def test_off_topic_still_blocked(self) -> None:
        with TestClient(app) as client:
            resp = client.post(
                "/api/chat",
                json={"message": "What is the weather in Tokyo?", "history": []},
            )
            self.assertEqual(resp.status_code, 200)
            self.assertEqual(_parse_sse(resp.text).strip(), OFF_TOPIC_REPLY)


if __name__ == "__main__":
    unittest.main()

