import unittest
from backend.utils.profile_validator import validate_profile_payload


class ProfileValidatorTests(unittest.TestCase):
    def test_accepts_complete_profile_structure(self):
        ok, errors = validate_profile_payload(
            {
                "meta": {"name": "Prajwal Chaudhary"},
                "roles": [],
                "skills": [],
                "projects": [],
            }
        )
        self.assertTrue(ok)
        self.assertEqual(errors, [])

    def test_reports_missing_keys(self):
        ok, errors = validate_profile_payload({"meta": {"name": ""}})
        self.assertFalse(ok)
        self.assertGreaterEqual(len(errors), 2)


if __name__ == "__main__":
    unittest.main()