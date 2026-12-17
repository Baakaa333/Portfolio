import unittest
from backend.utils.etag_helper import compute_json_etag


class EtagHelperTests(unittest.TestCase):
    def test_produces_identical_weak_etag_independent_of_dict_order(self):
        a = compute_json_etag({"name": "baakaa", "role": "hacker"})
        b = compute_json_etag({"role": "hacker", "name": "baakaa"})
        self.assertEqual(a, b)
        self.assertTrue(a.startswith('W/"'))


if __name__ == "__main__":
    unittest.main()