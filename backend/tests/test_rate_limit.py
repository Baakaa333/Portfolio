import unittest
from backend.utils.rate_limit import SlidingWindowRateLimiter


class RateLimitTests(unittest.TestCase):
    def test_blocks_excess_requests_and_recovers_after_window(self):
        limiter = SlidingWindowRateLimiter(max_requests=2, window_seconds=10.0)
        self.assertEqual(limiter.check("127.0.0.1", now=1.0), (True, 1))
        self.assertEqual(limiter.check("127.0.0.1", now=2.0), (True, 0))
        self.assertEqual(limiter.check("127.0.0.1", now=3.0), (False, 0))
        self.assertEqual(limiter.check("127.0.0.1", now=12.5), (True, 1))


if __name__ == "__main__":
    unittest.main()