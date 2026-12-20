"""Regression checks for the synthetic offline scanner benchmark corpus."""
from __future__ import annotations

import json
import re
import unittest
from pathlib import Path

FIXTURE_ROOT = Path(__file__).parent / "fixtures" / "scanner-benchmark"


class ScannerBenchmarkFixtureTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls) -> None:
        cls.manifest = json.loads((FIXTURE_ROOT / "manifest.json").read_text(encoding="utf-8"))

    def test_manifest_has_unique_cases_and_expected_schema(self) -> None:
        self.assertEqual(self.manifest["schema_version"], 1)
        cases = self.manifest["cases"]
        self.assertEqual(len(cases), 10)
        self.assertEqual(len({case["id"] for case in cases}), len(cases))
        self.assertEqual(len({case["path"] for case in cases}), len(cases))
        self.assertTrue(self.manifest["safety"]["synthetic_only"])
        self.assertFalse(self.manifest["safety"]["execute_fixture_commands"])
        self.assertFalse(self.manifest["safety"]["network_access_required"])

    def test_all_case_and_helper_paths_exist_inside_fixture_root(self) -> None:
        root = FIXTURE_ROOT.resolve()
        for case in self.manifest["cases"]:
            for relative in [case["path"], *case.get("helper_files", [])]:
                path = FIXTURE_ROOT / relative
                self.assertTrue(path.is_file(), f"Missing fixture path: {relative}")
                self.assertFalse(path.is_symlink(), f"Unexpected symlink fixture: {relative}")
                self.assertTrue(path.resolve().is_relative_to(root), f"Fixture path escapes root: {relative}")

    def test_external_fixture_hosts_are_reserved_examples(self) -> None:
        url_pattern = re.compile(r"https?://([^/\s)]+)")
        for path in FIXTURE_ROOT.rglob("*"):
            if not path.is_file():
                continue
            content = path.read_text(encoding="utf-8")
            for host in url_pattern.findall(content):
                hostname = host.rstrip(".,;:!?\x60'\"").split(":", 1)[0].lower()
                self.assertTrue(
                    hostname == "example.invalid" or hostname.endswith(".example.invalid"),
                    f"Non-reserved external host in {path.relative_to(FIXTURE_ROOT)}: {host}",
                )


if __name__ == "__main__":
    unittest.main()
