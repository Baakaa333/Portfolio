import unittest
from backend.utils.ip_resolver import resolve_client_ip


class IpResolverTests(unittest.TestCase):
    def test_prefers_first_hop_in_x_forwarded_for(self):
        ip = resolve_client_ip("203.0.113.9, 10.0.0.1", real_ip="10.0.0.2")
        self.assertEqual(ip, "203.0.113.9")

    def test_falls_back_to_socket_or_unknown(self):
        self.assertEqual(resolve_client_ip(None, None, "127.0.0.1"), "127.0.0.1")
        self.assertEqual(resolve_client_ip("", "", None), "UNKNOWN")


if __name__ == "__main__":
    unittest.main()