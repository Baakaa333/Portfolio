import unittest
from backend.utils.payload_guard import is_content_length_allowed


class PayloadGuardTests(unittest.TestCase):
    def test_allows_small_requests_and_blocks_oversized_bodies(self):
        self.assertTrue(is_content_length_allowed("2048", max_bytes=4096))
        self.assertFalse(is_content_length_allowed("999999", max_bytes=4096))
        self.assertFalse(is_content_length_allowed("invalid"))


if __name__ == "__main__":
    unittest.main()