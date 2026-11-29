import threading
from cachetools import TTLCache


class IPRateLimiter:
    """Bounded in-memory per-IP rate limiter for minute and daily quotas."""

    def __init__(self, per_minute: int = 12, per_day: int = 60) -> None:
        self._per_minute = per_minute
        self._per_day = per_day
        self._minute_cache: TTLCache[str, int] = TTLCache(maxsize=2048, ttl=60)
        self._day_cache: TTLCache[str, int] = TTLCache(maxsize=2048, ttl=86400)
        self._lock = threading.Lock()

    def check_and_increment(self, ip: str) -> tuple[bool, str | None]:
        """Return (allowed, error_message) for the given client IP."""
        key = ip or "unknown"
        with self._lock:
            min_count = self._minute_cache.get(key, 0)
            if min_count >= self._per_minute:
                return False, "Too many requests. Please wait a minute before asking again."

            day_count = self._day_cache.get(key, 0)
            if day_count >= self._per_day:
                return False, "Daily chat limit reached for this session. Please try again tomorrow."

            self._minute_cache[key] = min_count + 1
            self._day_cache[key] = day_count + 1
            return True, None

