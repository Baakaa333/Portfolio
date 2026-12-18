import unittest
from backend.utils.uptime_formatter import format_uptime_duration


class UptimeFormatterTests(unittest.TestCase):
    def test_formats_seconds_hours_and_days_cleanly(self):
        self.assertEqual(format_uptime_duration(45), "45s")
        self.assertEqual(format_uptime_duration(3665), "1h 1m 5s")
        self.assertEqual(format_uptime_duration(90061), "1d 1h 1m 1s")


if __name__ == "__main__":
    unittest.main()