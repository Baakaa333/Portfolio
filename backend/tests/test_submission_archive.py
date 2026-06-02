import unittest
from backend.utils.submission_archive import format_receipt_code, trim_submission_history


class SubmissionArchiveTests(unittest.TestCase):
    def test_formats_padded_receipt_codes(self):
        self.assertEqual(format_receipt_code(7), "MSG-00007")
        self.assertEqual(format_receipt_code(1240), "MSG-01240")

    def test_trims_oldest_entries_above_retention_cap(self):
        items = [{"id": i} for i in range(1, 6)]
        trimmed = trim_submission_history(items, max_entries=3)
        self.assertEqual([x["id"] for x in trimmed], [3, 4, 5])


if __name__ == "__main__":
    unittest.main()