"""Regression tests for the retained historical source-assessment evidence."""
from __future__ import annotations

import csv
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
REGISTER = ROOT / "docs/evidence/2026-12-19/RESOURCE-SOURCE-ASSESSMENT.csv"
RETIRED_NOTE = ROOT / "docs/REFERENCE-SOURCES.md"


class HistoricalSourceAssessmentTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls) -> None:
        with REGISTER.open(encoding="utf-8", newline="") as source:
            cls.rows = list(csv.DictReader(source))

    def test_source_inventory_and_duplicate_accounting_are_preserved(self) -> None:
        self.assertEqual(len(self.rows), 600)
        self.assertEqual(len({row["source_name"] for row in self.rows}), 600)
        self.assertEqual(sum(int(row["duplicate_occurrences"]) for row in self.rows), 603)
        self.assertEqual(
            sum(int(row["duplicate_occurrences"]) > 1 for row in self.rows),
            3,
        )

    def test_every_record_retains_a_rating_and_a_decision(self) -> None:
        allowed_ratings = {
            "High (5/5)",
            "High (4/5)",
            "Medium (3/5)",
            "Low–medium (2/5)",
            "Low (1/5)",
        }
        allowed_decisions = {"Adopt", "Adapt", "Monitor", "Reject"}
        self.assertTrue(all(row["relevance_rating"] in allowed_ratings for row in self.rows))
        self.assertTrue(all(row["decision"] in allowed_decisions for row in self.rows))
        self.assertTrue(all(row["source_name"] for row in self.rows))
        self.assertTrue(all(not row["source_url_redacted"] for row in self.rows))
        self.assertTrue(all(not row["original_source_urls_redacted"] for row in self.rows))
        self.assertTrue(all(not row["live_final_url_redacted"] for row in self.rows))
        self.assertTrue(all(row["relevance_rationale"] for row in self.rows))
        self.assertTrue(all(row["decision_rationale"] for row in self.rows))

    def test_historical_register_does_not_grant_executable_approval(self) -> None:
        for row in self.rows:
            if row["decision"] == "Monitor":
                self.assertIn("NOT APPROVED", row["integration_status"])
                self.assertIn("before adoption", row["next_action"].lower())

    def test_public_catalogue_is_retired_and_history_is_not_live_advice(self) -> None:
        note = RETIRED_NOTE.read_text(encoding="utf-8")
        self.assertIn("retired", note.lower())
        self.assertIn("historical provenance", note.lower())
        self.assertNotIn("active sources", note.lower())
        self.assertNotIn("http://", note.lower())
        self.assertNotIn("https://", note.lower())


if __name__ == "__main__":
    unittest.main()
