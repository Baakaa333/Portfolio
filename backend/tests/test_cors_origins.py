import unittest
from backend.utils.cors_origins import parse_cors_origins


class CorsOriginsTests(unittest.TestCase):
    def test_falls_back_to_localhost_defaults_when_blank(self):
        origins = parse_cors_origins("")
        self.assertIn("http://localhost:5173", origins)

    def test_strips_trailing_slashes_and_deduplicates_entries(self):
        origins = parse_cors_origins(
            "https://baakaa.dev/, https://baakaa.dev, ftp://invalid.host"
        )
        self.assertEqual(origins, ["https://baakaa.dev"])


if __name__ == "__main__":
    unittest.main()