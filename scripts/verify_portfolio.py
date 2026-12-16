"""Verifies portfolio backend unit tests and required frontend helper modules."""
from pathlib import Path
import sys
import unittest

ROOT = Path(__file__).resolve().parent.parent

REQUIRED_FRONTEND_UTILS = [
    "frontend/src/utils/cliParser.js",
    "frontend/src/utils/commandSuggest.js",
    "frontend/src/utils/globeCoords.js",
    "frontend/src/utils/cveFormatter.js",
    "frontend/src/utils/themeStorage.js",
]


def main() -> int:
    missing = [rel for rel in REQUIRED_FRONTEND_UTILS if not (ROOT / rel).exists()]
    if missing:
        print(f"Missing frontend utilities: {missing}", file=sys.stderr)
        return 1

    sys.path.insert(0, str(ROOT))
    suite = unittest.defaultTestLoader.discover(str(ROOT / "backend" / "tests"))
    result = unittest.TextTestRunner(verbosity=1).run(suite)
    return 0 if result.wasSuccessful() else 1


if __name__ == "__main__":
    raise SystemExit(main())