"""Unit tests for ForgeKit's repository validator (standard library only)."""
from __future__ import annotations

import tempfile
import unittest
from pathlib import Path

from scripts.validate_repository import (
    ValidationError,
    validate_internal_markdown_links,
    validate_skill_frontmatter,
    validate_skills,
)


class MarkdownLinkValidationTests(unittest.TestCase):
    def setUp(self) -> None:
        self.temp_dir = tempfile.TemporaryDirectory()
        self.root = Path(self.temp_dir.name)
        (self.root / "docs").mkdir()

    def tearDown(self) -> None:
        self.temp_dir.cleanup()

    def write(self, relative_path: str, content: str) -> None:
        path = self.root / relative_path
        path.parent.mkdir(parents=True, exist_ok=True)
        path.write_text(content, encoding="utf-8")

    def test_accepts_relative_link_and_heading_anchor(self) -> None:
        self.write("README.md", "[Guide](docs/guide.md#start-here)\n")
        self.write("docs/guide.md", "# Start Here\n\nContent.\n")
        self.assertEqual(validate_internal_markdown_links(self.root), 1)

    def test_rejects_missing_local_file(self) -> None:
        self.write("README.md", "[Missing](docs/not-found.md)\n")
        with self.assertRaisesRegex(ValidationError, "broken local link"):
            validate_internal_markdown_links(self.root)

    def test_rejects_path_escape(self) -> None:
        self.write("README.md", "[Outside](../outside.md)\n")
        with self.assertRaisesRegex(ValidationError, "escapes repository"):
            validate_internal_markdown_links(self.root)

    def test_rejects_missing_heading_anchor(self) -> None:
        self.write("README.md", "[Guide](docs/guide.md#missing)\n")
        self.write("docs/guide.md", "# Available\n")
        with self.assertRaisesRegex(ValidationError, "broken Markdown heading link"):
            validate_internal_markdown_links(self.root)

    def test_ignores_code_examples_and_checks_real_links(self) -> None:
        fence = chr(96) * 3
        self.write(
            "README.md",
            "[Existing](docs/guide.md)\n\n"
            + fence + "markdown\n[Example](does-not-exist.md)\n"
            + fence + "\n\nInline code: "
            + chr(96) + "[not a link](also-missing.md)" + chr(96) + ".\n",
        )
        self.write("docs/guide.md", "# Guide\n")
        self.assertEqual(validate_internal_markdown_links(self.root), 1)

    def test_checks_reference_style_link_destinations(self) -> None:
        self.write("README.md", "[guide-ref]: docs/guide.md\n")
        self.write("docs/guide.md", "# Guide\n")
        self.assertEqual(validate_internal_markdown_links(self.root), 1)


class SkillValidationTests(unittest.TestCase):
    def test_accepts_valid_skill_frontmatter(self) -> None:
        with tempfile.TemporaryDirectory() as temp:
            path = Path(temp) / "SKILL.md"
            path.write_text(
                "---\nname: sample-skill\n"
                "description: A sufficiently detailed description for this reusable skill.\n"
                "---\n\n# Skill\n",
                encoding="utf-8",
            )
            validate_skill_frontmatter(path, "sample-skill")

    def test_rejects_mismatched_skill_name(self) -> None:
        with tempfile.TemporaryDirectory() as temp:
            path = Path(temp) / "SKILL.md"
            path.write_text(
                "---\nname: other-skill\n"
                "description: A sufficiently detailed description for this reusable skill.\n"
                "---\n",
                encoding="utf-8",
            )
            with self.assertRaisesRegex(ValidationError, "frontmatter name"):
                validate_skill_frontmatter(path, "sample-skill")

    def test_all_required_skills_have_frontmatter(self) -> None:
        repo_root = Path(__file__).resolve().parents[1]
        self.assertGreaterEqual(validate_skills(repo_root), 5)


if __name__ == "__main__":
    unittest.main()
