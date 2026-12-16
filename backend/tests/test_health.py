import asyncio
import unittest
from backend.routers.health import health_check


class HealthRouterTests(unittest.TestCase):
    def test_returns_healthy_status_and_non_negative_uptime(self):
        payload = asyncio.run(health_check())
        self.assertEqual(payload["status"], "healthy")
        self.assertEqual(payload["service"], "portfolio-api")
        self.assertGreaterEqual(payload["uptime_seconds"], 0)


if __name__ == "__main__":
    unittest.main()