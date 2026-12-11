#!/usr/bin/env python3
"""Validate ForgeKit repository structure and skill frontmatter."""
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


def fail(message: str) -> None:
    print(f"ERROR: {message}", file=sys.stderr)
    raise SystemExit(1)


def main() -> None:
    if not (ROOT / "README.md").is_file():
        fail("README.md is missing")
    if not (ROOT / "LICENSE").is_file():
        fail("LICENSE is missing")

    skills_root = ROOT / "skills"
    actual = {p.name for p in skills_root.iterdir() if p.is_dir()} if skills_root.exists() else set()
    if actual != EXPECTED_SKILLS:
        fail(f"skill directories mismatch; expected {sorted(EXPECTED_SKILLS)}, got {sorted(actual)}")

    for name in sorted(EXPECTED_SKILLS):
        path = skills_root / name / "SKILL.md"
        if not path.is_file():
            fail(f"missing {path.relative_to(ROOT)}")
        text = path.read_text(encoding="utf-8")
        if not text.startswith("---\n"):
            fail(f"{path.relative_to(ROOT)} must start with YAML frontmatter")
        match = re.match(r"\A---\n(.*?)\n---\n", text, flags=re.DOTALL)
        if not match:
            fail(f"invalid or unterminated frontmatter in {path.relative_to(ROOT)}")
        fields = match.group(1)
        declared_name = re.search(r"^name:\s*([a-z0-9-]+)\s*$", fields, flags=re.MULTILINE)
        description = re.search(r"^description:\s*(.+)$", fields, flags=re.MULTILINE)
        if not declared_name or declared_name.group(1) != name:
            fail(f"frontmatter name must match directory {name}")
        if not description or len(description.group(1).strip()) < 40:
            fail(f"{path.relative_to(ROOT)} needs a useful description")

    required = [
        ".github/workflows/ci.yml",
        ".github/dependabot.yml",
        "docs/PROJECT-SETUP.md",
        "docs/QUALITY-GATES.md",
        "docs/CLOUDFLARE.md",
        "AGENTS.md",
    ]
    for item in required:
        if not (ROOT / item).is_file():
            fail(f"required file missing: {item}")

    env_example = ROOT / ".env.example"
    if env_example.exists():
        contents = env_example.read_text(encoding="utf-8")
        if re.search(r"(?i)(api[_-]?key|secret|password|token)\s*=\s*[^#\s][^\n]*", contents):
            fail(".env.example appears to contain a non-placeholder secret value")

    print("ForgeKit repository validation passed.")
    print(f"Validated {len(EXPECTED_SKILLS)} skills and {len(required)} required project files.")


if __name__ == "__main__":
    main()
