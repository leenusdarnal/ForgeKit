"""Regression tests for the canonical ForgeKit resource source assessment."""
from __future__ import annotations
import csv, re, unittest
from pathlib import Path
ROOT=Path(__file__).resolve().parents[1]
REGISTER=ROOT/"docs/evidence/2026-12-19/RESOURCE-SOURCE-ASSESSMENT.csv"
CATALOGUE=ROOT/"docs/REFERENCE-SOURCES.md"
class ResourceSourceAssessmentTests(unittest.TestCase):
 @classmethod
 def setUpClass(cls):
  with REGISTER.open(encoding="utf-8",newline="") as f: cls.rows=list(csv.DictReader(f))
  cls.urls=set(re.findall(r"\]\((https?://[^)]+)\)",CATALOGUE.read_text(encoding="utf-8")))
 def test_source_accounting_and_deduplication(self):
  self.assertEqual(len(self.rows),598)
  self.assertEqual(len({r["source_url"] for r in self.rows}),598)
  self.assertEqual(sum(int(r["duplicate_occurrences"]) for r in self.rows),600)
  self.assertEqual(sum(int(r["duplicate_occurrences"])>1 for r in self.rows),3)
 def test_all_sources_have_rating_and_decision(self):
  self.assertTrue(all(r["relevance_rating"] in {"High (5/5)","High (4/5)","Medium (3/5)","Low–medium (2/5)","Low (1/5)"} for r in self.rows))
  self.assertTrue(all(r["decision"] in {"Adopt","Adapt","Monitor","Reject"} for r in self.rows))
  self.assertTrue(all(r["relevance_rationale"] and r["decision_rationale"] for r in self.rows))
 def test_active_sources_have_mappings(self):
  active=[r for r in self.rows if r["catalogue_status"]=="active"]
  self.assertEqual(len(active),151)
  self.assertTrue(all(r["feature_workflow_mapping"] and r["source_specific_contribution"] and r["engineering_improvement"] for r in active))
  self.assertTrue(all("NOT APPROVED" in r["integration_status"] for r in active))
 def test_active_sources_pass_public_access_gate(self):
  active=[r for r in self.rows if r["catalogue_status"]=="active"]
  self.assertTrue(all(r["live_link_status"]=="reachable" for r in active))
  self.assertTrue(all(200 <= int(r["live_http_status"]) < 300 for r in active))
 def test_evidence_only_sources_are_not_approved(self):
  removed=[r for r in self.rows if r["catalogue_status"]=="evidence-only"]
  self.assertEqual(len(removed),447)
  self.assertTrue(all(r["decision"] in {"Reject","Monitor"} for r in removed))
  self.assertTrue(all(r["decision"]!="Monitor" or "evidence-only" in r["decision_scope"].lower() for r in removed))
  self.assertTrue(all(r["decision"]!="Monitor" or "NOT APPROVED" in r["integration_status"] for r in removed))
 def test_active_catalogue_exactly_matches_register(self):
  active={r["source_url"] for r in self.rows if r["catalogue_status"]=="active"}
  self.assertEqual(len(self.urls),151)
  self.assertEqual(self.urls,active)
 def test_canonical_paths(self):
  self.assertIn("https://github.com/google-labs-code/design.md",self.urls)
  self.assertIn("https://github.com/vercel-labs/web-interface-guidelines",self.urls)
  self.assertNotIn("https://github.com/google-labs-code/design-md",self.urls)
  self.assertNotIn("https://github.com/vercel-labs/web-design-guidelines",self.urls)
  self.assertIn("https://github.com/emilkowalski/skills",self.urls)
  self.assertIn("https://github.com/onlook-dev/onlook",self.urls)
  self.assertIn("https://github.com/yamadashy/repomix",self.urls)
  self.assertNotIn("https://github.com/punkpeye/awesome-mcp-servers",self.urls)
  self.assertNotIn("https://github.com/microsoft/markitdown",self.urls)
 def test_monitor_never_implies_approved_integration(self):
  for r in self.rows:
   if r["decision"]=="Monitor":
    self.assertIn("NOT APPROVED",r["integration_status"])
    self.assertIn("before adoption",r["next_action"].lower())
if __name__=="__main__": unittest.main()
