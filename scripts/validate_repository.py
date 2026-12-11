#!/usr/bin/env python3
"""Validate ForgeKit's guide, reusable templates and agent skill metadata."""
from __future__ import annotations

import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
EXPECTED_SKILLS = {
    "research-and-documentation",
    "spec-driven-development",
    "debug-and-verify",
    "production-code-review",
}
REQUIRED_FILES = [
    "README.md",
    "LICENSE",
    "AGENTS.md",
    "docs/PROJECT-STARTER-GUIDE.md",
    "docs/PROJECT-SETUP.md",
    "docs/AI-AGENT-GUIDE.md",
    "docs/MAKE-NO-MISTAKES.md",
    "docs/ARCHITECTURE.md",
    "docs/STACK-SELECTION.md",
    "docs/QUALITY-GATES.md",
    "docs/MCP-CONNECTIONS.md",
    "docs/REFERENCE-SOURCES.md",
    "docs/REPOSITORY-ROADMAP.md",
    "templates/project-brief.md",
    "templates/agent-instructions.md",
    "templates/project-kickoff-prompt.md",
    "templates/project-plan.md",
    "templates/feature-spec.md",
    "templates/decision-record.md",
    "templates/verification-report.md",
    "templates/bug-report.md",
    ".github/workflows/ci.yml",
]


def fail(message: str) -> None:
    print(f"ERROR: {message}", file=sys.stderr)
    raise SystemExit(1)


def validate_required_files() -> None:
    missing = [item for item in REQUIRED_FILES if not (ROOT / item).is_file()]
    if missing:
        fail("required files missing: " + ", ".join(missing))


def validate_skills() -> None:
    skills_root = ROOT / "skills"
    actual = {p.name for p in skills_root.iterdir() if p.is_dir()} if skills_root.exists() else set()
    if actual != EXPECTED_SKILLS:
        fail(f"skill directories mismatch; expected {sorted(EXPECTED_SKILLS)}, got {sorted(actual)}")

    for name in sorted(EXPECTED_SKILLS):
        path = skills_root / name / "SKILL.md"
        if not path.is_file():
            fail(f"missing {path.relative_to(ROOT)}")
        content = path.read_text(encoding="utf-8")
        if not content.startswith("---\n"):
            fail(f"{path.relative_to(ROOT)} must start with YAML frontmatter")
        match = re.match(r"\A---\n(.*?)\n---\n", content, flags=re.DOTALL)
        if not match:
            fail(f"invalid or unterminated frontmatter in {path.relative_to(ROOT)}")
        frontmatter = match.group(1)
        declared_name = re.search(r"^name:\s*([a-z0-9-]+)\s*$", frontmatter, flags=re.MULTILINE)
        description = re.search(r"^description:\s*(.+)$", frontmatter, flags=re.MULTILINE)
        if not declared_name or declared_name.group(1) != name:
            fail(f"frontmatter name must match directory {name}")
        if not description or len(description.group(1).strip()) < 40:
            fail(f"{path.relative_to(ROOT)} needs a useful description")


def validate_internal_markdown_links() -> None:
    link_pattern = re.compile(r"!?\[[^\]]*\]\(([^)]+)\)")
    checked = 0
    for path in ROOT.rglob("*.md"):
        if any(part in {".git", "node_modules"} for part in path.parts):
            continue
        content = path.read_text(encoding="utf-8")
        for raw_target in link_pattern.findall(content):
            target = raw_target.strip().split("#", 1)[0]
            if not target or target.startswith(("https://", "http://", "mailto:", "tel:", "data:")):
                continue
            target_path = (path.parent / target).resolve()
            try:
                target_path.relative_to(ROOT.resolve())
            except ValueError:
                fail(f"link escapes repository in {path.relative_to(ROOT)}: {raw_target}")
            if not target_path.exists():
                fail(f"broken local link in {path.relative_to(ROOT)}: {raw_target}")
            checked += 1
    print(f"Validated {checked} local Markdown links.")


def main() -> None:
    validate_required_files()
    validate_skills()
    validate_internal_markdown_links()
    print("ForgeKit guide validation passed.")
    print(f"Validated {len(EXPECTED_SKILLS)} skills and {len(REQUIRED_FILES)} required files.")


if __name__ == "__main__":
    main()
