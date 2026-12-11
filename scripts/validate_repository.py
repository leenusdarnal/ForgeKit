#!/usr/bin/env python3
"""Validate ForgeKit's required guides, reusable skills and local Markdown links."""
from __future__ import annotations

import re
import sys
from pathlib import Path
from urllib.parse import unquote, urlsplit

ROOT = Path(__file__).resolve().parents[1]

REQUIRED_SKILLS = {
    "research-and-documentation",
    "spec-driven-development",
    "debug-and-verify",
    "production-code-review",
    "threat-modeling",
}

REQUIRED_FILES = [
    "README.md",
    "LICENSE",
    "CONTRIBUTING.md",
    "SECURITY.md",
    "AGENTS.md",
    "docs/PROJECT-STARTER-GUIDE.md",
    "docs/PROJECT-SETUP.md",
    "docs/AI-AGENT-GUIDE.md",
    "docs/AI-AGENT-COMPATIBILITY.md",
    "docs/MAKE-NO-MISTAKES.md",
    "docs/ARCHITECTURE.md",
    "docs/STACK-SELECTION.md",
    "docs/QUALITY-GATES.md",
    "docs/SECURITY-AND-SUPPLY-CHAIN.md",
    "docs/MCP-CONNECTIONS.md",
    "docs/REFERENCE-SOURCES.md",
    "docs/REPOSITORY-ROADMAP.md",
    "docs/REPOSITORY-AUDIT.md",
    "docs/MAINTENANCE-AND-RETIREMENT.md",
    "docs/PILOT-VALIDATION.md",
    "docs/CROSS-AGENT-COPILOT-REPORT.md",
    "docs/CROSS-AGENT-CHATGPT-REPORT.md",
    "docs/CROSS-AGENT-CLAUDE-REPORT.md",
    "examples/end-to-end-project-lifecycle.md",
    "templates/project-brief.md",
    "templates/agent-instructions.md",
    "templates/project-kickoff-prompt.md",
    "templates/project-plan.md",
    "templates/feature-spec.md",
    "templates/decision-record.md",
    "templates/verification-report.md",
    "templates/bug-report.md",
    "templates/project-handover.md",
    "templates/release-checklist.md",
    "templates/maintenance-review.md",
    "templates/project-retirement.md",
    ".github/workflows/ci.yml",
    ".github/PULL_REQUEST_TEMPLATE.md",
]


class ValidationError(ValueError):
    """Raised when repository structure or documentation is invalid."""


def validate_required_files(root: Path = ROOT) -> None:
    missing = [item for item in REQUIRED_FILES if not (root / item).is_file()]
    if missing:
        raise ValidationError("required files missing: " + ", ".join(missing))


def validate_skill_frontmatter(path: Path, expected_name: str) -> None:
    content = path.read_text(encoding="utf-8")
    if not content.startswith("---\n"):
        raise ValidationError(f"{path}: must start with YAML frontmatter")

    match = re.match(r"\A---\n(.*?)\n---\n", content, flags=re.DOTALL)
    if not match:
        raise ValidationError(f"{path}: invalid or unterminated YAML frontmatter")

    frontmatter = match.group(1)
    names = re.findall(r"^name:\s*([^\s#]+)\s*$", frontmatter, flags=re.MULTILINE)
    descriptions = re.findall(
        r"^description:\s*(.*?)\s*$", frontmatter, flags=re.MULTILINE
    )
    if names != [expected_name]:
        raise ValidationError(
            f"{path}: frontmatter name must be exactly {expected_name!r}"
        )
    if len(descriptions) != 1 or len(descriptions[0].strip().strip("\"'")) < 40:
        raise ValidationError(
            f"{path}: needs one useful description (at least 40 characters)"
        )


def validate_skills(root: Path = ROOT) -> int:
    skills_root = root / "skills"
    if not skills_root.is_dir():
        raise ValidationError("skills directory is missing")

    directories = sorted(path for path in skills_root.iterdir() if path.is_dir())
    actual = {path.name for path in directories}
    missing = REQUIRED_SKILLS - actual
    if missing:
        raise ValidationError(f"required skills missing: {sorted(missing)}")

    for directory in directories:
        skill_file = directory / "SKILL.md"
        if not skill_file.is_file():
            raise ValidationError(f"missing {skill_file.relative_to(root)}")
        validate_skill_frontmatter(skill_file, directory.name)

    return len(directories)


def _without_code(lines: list[str]) -> list[str]:
    """Remove fenced and inline code so examples are not parsed as real links."""
    visible: list[str] = []
    fence_char: str | None = None
    fence_length = 0
    tick = chr(96)

    for line in lines:
        fence = re.match(r"^\s{0,3}(" + re.escape(tick) + r"{3,}|~{3,})", line)
        if fence_char is None:
            if fence:
                marker = fence.group(1)
                fence_char = marker[0]
                fence_length = len(marker)
                continue
        else:
            closing = re.match(
                rf"^\s{{0,3}}{re.escape(fence_char)}{{{fence_length},}}\s*$",
                line,
            )
            if closing:
                fence_char = None
                fence_length = 0
            continue

        visible.append(re.sub(r"(" + re.escape(tick) + r"+).*?\1", "", line))

    return visible


def _heading_anchors(path: Path) -> set[str]:
    content = path.read_text(encoding="utf-8")
    anchors: set[str] = set()
    counts: dict[str, int] = {}
    tick = chr(96)

    for line in _without_code(content.splitlines()):
        heading = re.match(r"^\s{0,3}#{1,6}\s+(.+?)\s*#*\s*$", line)
        if not heading:
            continue
        title = re.sub(r"<[^>]+>", "", heading.group(1))
        title = re.sub("[" + re.escape(tick) + r"*_~]", "", title)
        slug = re.sub(r"[^\w -]", "", title, flags=re.UNICODE)
        slug = re.sub(r"\s+", "-", slug.strip().lower())
        if not slug:
            continue
        number = counts.get(slug, 0)
        anchors.add(slug if number == 0 else f"{slug}-{number}")
        counts[slug] = number + 1

    return anchors


def _markdown_destinations(content: str) -> list[str]:
    lines = _without_code(content.splitlines())
    text = "\n".join(lines)
    destinations: list[str] = []

    # Match both normal Markdown links and images.
    inline = re.compile(r"!?\[(?:[^\]]*)\]\(\s*(<[^>]+>|(?:\\.|[^()\s])+)")

    reference_definition = re.compile(
        r"^\s{0,3}\[[^\]]+\]:\s*(<[^>]+>|\S+)",
        flags=re.MULTILINE,
    )

    for match in inline.finditer(text):
        destinations.append(match.group(1).strip("<>"))
    for match in reference_definition.finditer(text):
        destinations.append(match.group(1).strip("<>"))

    return destinations


def validate_internal_markdown_links(root: Path = ROOT) -> int:
    checked = 0
    root = root.resolve()

    for source in root.rglob("*.md"):
        if any(part in {".git", "node_modules", ".venv"} for part in source.parts):
            continue

        for raw_target in _markdown_destinations(source.read_text(encoding="utf-8")):
            target = raw_target.replace(r"\ ", " ").strip()
            if not target:
                continue

            parsed = urlsplit(target)
            if parsed.scheme.lower() in {
                "http", "https", "mailto", "tel", "data", "ftp"
            }:
                continue
            if parsed.netloc:
                continue

            decoded_path = unquote(parsed.path)
            candidate = (
                (source.parent / decoded_path).resolve()
                if decoded_path
                else source.resolve()
            )

            try:
                candidate.relative_to(root)
            except ValueError as exc:
                raise ValidationError(
                    f"link escapes repository in {source.relative_to(root)}: {raw_target}"
                ) from exc

            if not candidate.exists():
                raise ValidationError(
                    f"broken local link in {source.relative_to(root)}: {raw_target}"
                )

            if (
                parsed.fragment
                and candidate.is_file()
                and candidate.suffix.lower() == ".md"
                and parsed.fragment not in _heading_anchors(candidate)
            ):
                raise ValidationError(
                    f"broken Markdown heading link in {source.relative_to(root)}: {raw_target}"
                )

            checked += 1

    return checked


def main() -> int:
    try:
        validate_required_files()
        skill_count = validate_skills()
        link_count = validate_internal_markdown_links()
    except ValidationError as error:
        print(f"ERROR: {error}", file=sys.stderr)
        return 1

    print(f"Validated {link_count} local Markdown links.")
    print(f"Validated {skill_count} skills and {len(REQUIRED_FILES)} required files.")
    print("ForgeKit repository validation passed.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
