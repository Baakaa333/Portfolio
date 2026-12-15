"""In-memory sliding-window rate limiter keyed by client IP address."""
from collections import defaultdict
import time
from typing import Dict, List, Tuple


class SlidingWindowRateLimiter:
    def __init__(self, max_requests: int = 5, window_seconds: float = 60.0) -> None:
        self.max_requests = max(1, max_requests)
        self.window_seconds = max(1.0, window_seconds)
        self._hits: Dict[str, List[float]] = defaultdict(list)

    def check(self, client_key: str, now: float | None = None) -> Tuple[bool, int]:
        current = time.monotonic() if now is None else now
        cutoff = current - self.window_seconds
        recent = [ts for ts in self._hits[client_key] if ts > cutoff]

        if len(recent) >= self.max_requests:
            self._hits[client_key] = recent
            return False, 0

        recent.append(current)
        self._hits[client_key] = recent
        return True, max(0, self.max_requests - len(recent))