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
    ".agents/skills/research-and-documentation/SKILL.md",
    ".github/skills/research-and-documentation/SKILL.md",
    ".agents/skills/spec-driven-development/SKILL.md",
    ".github/skills/spec-driven-development/SKILL.md",
    ".agents/skills/debug-and-verify/SKILL.md",
    ".github/skills/debug-and-verify/SKILL.md",
    ".agents/skills/production-code-review/SKILL.md",
    ".github/skills/production-code-review/SKILL.md",
    ".agents/skills/threat-modeling/SKILL.md",
    ".github/skills/threat-modeling/SKILL.md",
    "docs/PRODUCT-CHARTER.md",
    "docs/FIRST-PROJECT-WORKFLOW.md",
    "docs/SKILL-USAGE-AND-QUALITY.md",
    "docs/PROJECT-STARTER-GUIDE.md",
    "docs/AI-AGENT-GUIDE.md",
    "docs/AI-AGENT-COMPATIBILITY.md",
    "docs/evidence/README.md",
    "docs/evidence/2026-12-14/UI-AUDIT-2026-12-14.md",
    "docs/evidence/2026-12-14/UI-IMPLEMENTATION-STATUS-2026-12-14.txt",
    "docs/evidence/cross-agent/2026-12-11/CROSS-AGENT-CHATGPT-REPORT.md",
    "docs/evidence/cross-agent/2026-12-11/CROSS-AGENT-CLAUDE-REPORT.md",
    "docs/evidence/cross-agent/2026-12-11/CROSS-AGENT-COPILOT-REPORT.md",
    "docs/evidence/skill-revalidation/INDEPENDENT-REVIEW-WORKSHEET.md",
    "docs/evidence/skill-revalidation/chatgpt/REPORT.md",
    "docs/evidence/skill-revalidation/copilot/REPORT.md",
    "docs/MAKE-NO-MISTAKES.md",
    "docs/ARCHITECTURE.md",
    "docs/STACK-SELECTION.md",
    "docs/QUALITY-GATES.md",
    "docs/QUALITY-OBSERVABILITY.md",
    "docs/FEEDBACK-TRIAGE.md",
    "docs/CROSS-AGENT-SKILL-REVALIDATION.md",
    "docs/SECURITY-AND-SUPPLY-CHAIN.md",
    "docs/MCP-CONNECTIONS.md",
    "docs/REFERENCE-SOURCES.md",
    "docs/evidence/2026-12-16/REFERENCE-SOURCES-ARCHIVE-2026-12-16.md",
    "docs/evidence/2026-12-16/OMGSKILLS-DISCOVERY-REVIEW.md",
    "docs/evidence/2026-12-14/STANDARDS-RESOURCE-REVIEW.md",
    "docs/evidence/2026-12-14/SECURITY-RESOURCE-REVIEW.md",
    "docs/evidence/2026-12-14/AGENT-RESOURCE-REVIEW.md",
    "docs/evidence/2026-12-14/MCP-RESOURCE-REVIEW.md",
    "docs/evidence/2026-12-14/DESIGN-RESOURCE-REVIEW.md",
    "docs/evidence/2026-12-19/ANIMATION-TOOLING-REVIEW.md",
    "docs/evidence/2026-12-19/ANIMATION-REPOSITORY-REVIEW.md",
    "docs/REPOSITORY-ROADMAP.md",
    "docs/evidence/2026-12-16/REPOSITORY-AUDIT-BASELINE-AND-FOLLOW-UP.md",
    "docs/MAINTENANCE-AND-RETIREMENT.md",
    "docs/evidence/2026-12-11/OWNER-PROJECT-PILOT-VALIDATION.md",
    "docs/DEVELOPER-ADOPTION-PILOT.md",
    "examples/end-to-end-project-lifecycle.md",
    "templates/project-brief.md",
    "templates/agent-instructions.md",
    "templates/resource-evaluation.md",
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


REQUIRED_SKILL_SECTIONS = (
    "Inputs",
    "Outputs",
    "Completion criteria",
    "Stop and escalate",
    "Not a substitute for",
)


class ValidationError(ValueError):
    """Raised when repository structure or documentation is invalid."""


def validate_required_files(root: Path = ROOT) -> None:
    missing = [item for item in REQUIRED_FILES if not (root / item).is_file()]
    if missing:
        raise ValidationError("required files missing: " + ", ".join(missing))


def validate_skill_frontmatter(path: Path, expected_name: str) -> None:
    """Validate the supported Agent Skills frontmatter subset without a YAML dependency.

    ForgeKit skill metadata supports name, description, license, compatibility and a
    string-valued metadata map. The experimental allowed-tools field remains unsupported.
    """
    content = path.read_text(encoding="utf-8")
    if not content.startswith("---\n"):
        raise ValidationError(f"{path}: must start with YAML frontmatter")

    match = re.match(r"\A---\n(.*?)\n---\n", content, flags=re.DOTALL)
    if not match:
        raise ValidationError(f"{path}: invalid or unterminated YAML frontmatter")

    lines = match.group(1).splitlines()
    fields: dict[str, str] = {}
    metadata: dict[str, str] = {}
    index = 0
    while index < len(lines):
        line = lines[index]
        index += 1
        if not line.strip() or line.lstrip().startswith("#"):
            continue
        if "\t" in line:
            raise ValidationError(f"{path}: tabs are not allowed in YAML frontmatter")
        if line[0].isspace():
            raise ValidationError(f"{path}: unexpected indentation in frontmatter")
        field_match = re.fullmatch(r"([A-Za-z][A-Za-z0-9_-]*):(?:[ ]+(.*))?", line)
        if not field_match:
            raise ValidationError(f"{path}: malformed frontmatter field: {line!r}")

        key, raw_value = field_match.group(1), field_match.group(2) or ""
        if key not in {"name", "description", "license", "metadata", "compatibility"}:
            raise ValidationError(f"{path}: unsupported frontmatter key: {key}")
        if key in fields:
            raise ValidationError(f"{path}: duplicate frontmatter key: {key}")

        value = raw_value.strip()
        if key == "metadata":
            if value:
                raise ValidationError(f"{path}: metadata must be a YAML mapping")
            while index < len(lines) and (not lines[index].strip() or lines[index].startswith("  ")):
                nested = lines[index]
                index += 1
                if not nested.strip():
                    continue
                if "\t" in nested or not nested.startswith("  ") or nested.startswith("   "):
                    raise ValidationError(f"{path}: metadata entries must use exactly two spaces")
                entry = re.fullmatch(r"  ([a-z][a-z0-9_-]*):[ ]+(.+)", nested)
                if not entry:
                    raise ValidationError(f"{path}: malformed metadata entry: {nested!r}")
                metadata_key, metadata_value = entry.group(1), entry.group(2).strip()
                if metadata_key in metadata:
                    raise ValidationError(f"{path}: duplicate metadata key: {metadata_key}")
                if metadata_value.startswith('"') and metadata_value.endswith('"'):
                    metadata_value = metadata_value[1:-1]
                if not metadata_value:
                    raise ValidationError(f"{path}: metadata values must not be empty")
                metadata[metadata_key] = metadata_value
            fields[key] = "mapping"
        elif key == "description" and re.fullmatch(r"[>|](?:[+-])?", value):
            block_lines: list[str] = []
            while index < len(lines):
                block_line = lines[index]
                if block_line.strip() and not block_line.startswith(" "):
                    break
                if "\t" in block_line:
                    raise ValidationError(f"{path}: tabs are not allowed in YAML frontmatter")
                block_lines.append(block_line)
                index += 1
            nonblank = [item for item in block_lines if item.strip()]
            if nonblank and any(not item.startswith("  ") for item in nonblank):
                raise ValidationError(
                    f"{path}: description block content must be indented by at least two spaces"
                )
            content_lines = [item[2:] if item.strip() else "" for item in block_lines]
            value = (
                " ".join(item.strip() for item in content_lines if item.strip())
                if value.startswith(">")
                else "\n".join(content_lines).strip()
            )
            fields[key] = value
        elif key == "compatibility":
            if value.startswith('"') and value.endswith('"'):
                value = value[1:-1]
            if not value:
                raise ValidationError(f"{path}: compatibility must not be empty when provided")
            if len(value) > 500:
                raise ValidationError(f"{path}: compatibility must not exceed 500 characters")
            fields[key] = value
        elif key == "description" and not value:
            raise ValidationError(f"{path}: description must not be empty")
        elif key == "name" and not re.fullmatch(r"[a-z0-9]+(?:-[a-z0-9]+)*", value):
            raise ValidationError(f"{path}: name must be an unquoted lowercase hyphenated identifier")
        else:
            if key == "license" and not value:
                raise ValidationError(f"{path}: license must not be empty")
            fields[key] = value

    required = {"name", "description"}
    if expected_name in REQUIRED_SKILLS:
        required |= {"license", "metadata"}
    if not required.issubset(fields):
        missing = sorted(required - set(fields))
        raise ValidationError(f"{path}: missing required frontmatter key(s): {', '.join(missing)}")
    if fields["name"] != expected_name:
        raise ValidationError(f"{path}: frontmatter name must be exactly {expected_name!r}")
    if len(fields["name"]) > 64:
        raise ValidationError(f"{path}: name must not exceed 64 characters")
    if len(fields["description"].strip()) < 40:
        raise ValidationError(f"{path}: needs one useful description (at least 40 characters)")
    if len(fields["description"].strip()) > 1024:
        raise ValidationError(f"{path}: description must not exceed 1024 characters")
    if expected_name in REQUIRED_SKILLS:
        if not {"author", "version"}.issubset(metadata):
            raise ValidationError(f"{path}: metadata must include author and version")
        if not re.fullmatch(r"(?:0|[1-9]\d*)\.(?:0|[1-9]\d*)\.(?:0|[1-9]\d*)", metadata["version"]):
            raise ValidationError(f"{path}: metadata version must use MAJOR.MINOR.PATCH")

def validate_skill_sections(path: Path) -> None:
    """Require each contract section to exist outside code fences and contain content."""
    lines = _without_code(path.read_text(encoding="utf-8").splitlines())
    sections: dict[str, list[str]] = {}
    current_heading: str | None = None

    for line in lines:
        heading = re.match(r"^\s{0,3}(#{1,6})\s+(.+?)\s*#*\s*$", line)
        if heading:
            level = len(heading.group(1))
            title = heading.group(2).strip()
            if level == 2:
                current_heading = title
                sections.setdefault(title, [])
            continue
        if current_heading is not None:
            sections[current_heading].append(line)

    missing = [
        section for section in REQUIRED_SKILL_SECTIONS
        if section not in sections or not any(line.strip() for line in sections[section])
    ]
    if missing:
        raise ValidationError(
            f"{path}: missing or empty required skill sections: {', '.join(missing)}"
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
        validate_skill_sections(skill_file)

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

    html_anchor = re.compile(
        r"<a\b[^>]*?\bhref\s*=\s*(?:\"([^\"]*)\"|'([^']*)'|([^\s>]+))",
        flags=re.IGNORECASE | re.DOTALL,
    )
    for match in html_anchor.finditer(text):
        destinations.append(next(group for group in match.groups() if group is not None))

    return destinations


def validate_agent_skill_mirrors(root: Path = ROOT) -> int:
    """Keep native Codex/Copilot skill locations byte-identical to canonical skills/."""
    mirror_roots = (root / ".agents" / "skills", root / ".github" / "skills")
    for skill_name in sorted(REQUIRED_SKILLS):
        canonical = root / "skills" / skill_name / "SKILL.md"
        if not canonical.is_file():
            raise ValidationError(f"canonical skill is missing: skills/{skill_name}/SKILL.md")
        canonical_content = canonical.read_bytes()
        for mirror_root in mirror_roots:
            mirror = mirror_root / skill_name / "SKILL.md"
            if not mirror.is_file():
                raise ValidationError(f"missing agent skill mirror: {mirror.relative_to(root)}")
            if mirror.read_bytes() != canonical_content:
                raise ValidationError(f"agent skill mirror is out of sync: {mirror.relative_to(root)}")
    return len(REQUIRED_SKILLS) * len(mirror_roots)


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


def validate_no_external_markdown_links(root: Path = ROOT) -> int:
    """Reject outbound links and URL strings in all repository documentation.

    This includes dated evidence and CSV registers: provenance labels and
    findings remain, but outbound destinations are intentionally removed.
    Operational URLs in source code, package locks and workflow configuration
    are outside this documentation-content policy.
    """
    root = root.resolve()
    sources = list(root.glob("*.md"))
    for directory in ("docs", "skills", "templates", "examples"):
        folder = root / directory
        if folder.is_dir():
            sources.extend(
                source for source in folder.rglob("*")
                if source.is_file() and source.suffix.lower() in {".md", ".csv", ".txt"}
            )

    external_url_pattern = re.compile(r"(?i)(?:https?://|www\\.)[^\\s<>\\\"'`]+")
    checked = 0
    for source in sorted(set(sources)):
        content = source.read_text(encoding="utf-8")
        for raw_target in _markdown_destinations(content):
            parsed = urlsplit(raw_target.strip("<>"))
            if parsed.scheme or parsed.netloc:
                raise ValidationError(
                    "external HTTP(S) link in repository documentation: "
                    f"{source.relative_to(root)} -> {raw_target}"
                )
        match = external_url_pattern.search(content)
        if match:
            raise ValidationError(
                "external URL text in repository documentation: "
                f"{source.relative_to(root)} -> {match.group(0)}"
            )
        checked += 1
    return checked


def validate_agent_skill_references(root: Path = ROOT) -> int:
    """Ensure skill paths explicitly listed in AGENTS.md resolve to files."""
    agents_file = root / "AGENTS.md"
    content = agents_file.read_text(encoding="utf-8")
    references = re.findall(
        r"^\s*[-*]\s+(skills/[^\s]+/SKILL\.md)\s*$",
        content,
        flags=re.MULTILINE,
    )
    expected = {f"skills/{name}/SKILL.md" for name in REQUIRED_SKILLS}
    actual = set(references)
    missing = sorted(expected - actual)
    duplicates = sorted({item for item in references if references.count(item) > 1})
    if missing:
        raise ValidationError(
            "AGENTS.md: required skill references missing: " + ", ".join(missing)
        )
    if duplicates:
        raise ValidationError(
            "AGENTS.md: duplicate skill references: " + ", ".join(duplicates)
        )

    for reference in references:
        if not (root / reference).is_file():
            raise ValidationError(f"AGENTS.md: referenced skill file is missing: {reference}")

    return len(references)


def validate_required_ci_job_name(root: Path = ROOT) -> None:
    """Protect the exact GitHub Actions job name required by the main ruleset."""
    workflow = root / ".github" / "workflows" / "ci.yml"
    lines = workflow.read_text(encoding="utf-8").splitlines()
    in_jobs = False
    in_required_job = False
    found_name = False

    for line in lines:
        if line == "jobs:":
            in_jobs = True
            continue
        if not in_jobs:
            continue
        if re.match(r"^\S", line):
            break
        if re.match(r"^  [A-Za-z0-9_-]+:\s*$", line):
            in_required_job = line.strip() == "repository-validation:"
            continue
        if in_required_job:
            match = re.match(r"^    name:\s*(.*?)\s*$", line)
            if match:
                found_name = match.group(1).strip('"') == (
                    "Validate repository structure, skills and tests"
                )
                break

    if not found_name:
        raise ValidationError(
            ".github/workflows/ci.yml: required job name must remain "
            "'Validate repository structure, skills and tests'"
        )


def validate_required_site_ci_job_name(root: Path = ROOT) -> None:
    """Protect the exact documentation-site check name used by the main ruleset."""
    workflow = root / ".github" / "workflows" / "site-ci.yml"
    if not workflow.is_file():
        raise ValidationError(".github/workflows/site-ci.yml is missing")

    lines = workflow.read_text(encoding="utf-8").splitlines()
    in_jobs = False
    in_required_job = False
    found_name = False

    for line in lines:
        if line == "jobs:":
            in_jobs = True
            continue
        if not in_jobs:
            continue
        if re.match(r"^\S", line):
            break
        if re.match(r"^  [A-Za-z0-9_-]+:\s*$", line):
            in_required_job = line.strip() == "site-validation:"
            continue
        if in_required_job:
            match = re.match(r"^    name:\s*(.*?)\s*$", line)
            if match:
                found_name = match.group(1).strip('"') == (
                    "Build and test documentation site"
                )
                break

    if not found_name:
        raise ValidationError(
            ".github/workflows/site-ci.yml: required job name must remain "
            "'Build and test documentation site'"
        )


def validate_workflow_action_pins(root: Path = ROOT) -> int:
    """Require external GitHub Actions to use immutable 40-character commit SHAs."""
    workflow_root = root / ".github" / "workflows"
    if not workflow_root.is_dir():
        raise ValidationError(".github/workflows directory is missing")

    checked = 0
    uses_pattern = re.compile(r"^\s*(?:-\s*)?uses\s*:\s*([^\s#]+)", flags=re.MULTILINE)
    for workflow in sorted(
        path for path in workflow_root.iterdir()
        if path.is_file() and path.suffix.lower() in {".yml", ".yaml"}
    ):
        content = workflow.read_text(encoding="utf-8")
        for match in uses_pattern.finditer(content):
            action = match.group(1).strip("\"'")
            if action.startswith(("./", "docker://")):
                continue
            if "@" not in action:
                raise ValidationError(
                    f"{workflow.relative_to(root)}: action is not pinned to a commit SHA: {action}"
                )
            revision = action.rsplit("@", 1)[1]
            if not re.fullmatch(r"[0-9a-fA-F]{40}", revision):
                raise ValidationError(
                    f"{workflow.relative_to(root)}: action must use a full 40-character commit SHA: {action}"
                )
            checked += 1

    return checked


def _is_pages_deploy_permissions_block(
    workflow: Path, active_lines: list[str], permission_index: int, indent: int
) -> bool:
    """Recognize only jobs.deploy.permissions in the dedicated Pages workflow."""
    if workflow.name not in {"pages.yml", "site-ci.yml"} or indent != 4:
        return False

    in_jobs = False
    current_job: str | None = None
    for line in active_lines[:permission_index]:
        line_indent = len(line) - len(line.lstrip(" "))
        stripped = line.strip()
        if line_indent == 0:
            in_jobs = stripped == "jobs:"
            current_job = None
        elif in_jobs and line_indent == 2:
            job_header = re.fullmatch(r"([A-Za-z0-9_-]+):", stripped)
            if job_header:
                current_job = job_header.group(1)

    return in_jobs and current_job == "deploy"


def validate_workflow_security(root: Path = ROOT) -> None:
    """Enforce least-privilege permissions and safe triggers in GitHub workflows.

    This checks the constrained YAML patterns used by ForgeKit; it is not a
    general-purpose YAML parser.
    """
    workflow_root = root / ".github" / "workflows"
    if not workflow_root.is_dir():
        raise ValidationError(".github/workflows directory is missing")

    workflows = sorted(
        path for path in workflow_root.iterdir()
        if path.is_file() and path.suffix.lower() in {".yml", ".yaml"}
    )
    for workflow in workflows:
        lines = workflow.read_text(encoding="utf-8").splitlines()
        active = [line for line in lines if line.strip() and not line.lstrip().startswith("#")]
        top_level_permissions = False
        pages_deploy_permission_blocks = 0
        in_jobs = False
        current_job: str | None = None

        for index, line in enumerate(active):
            line_indent = len(line) - len(line.lstrip(" "))
            stripped = line.strip()
            if line_indent == 0:
                in_jobs = stripped == "jobs:"
                current_job = None
            elif in_jobs and line_indent == 2:
                job_header = re.fullmatch(r"([A-Za-z0-9_-]+):", stripped)
                if job_header:
                    current_job = job_header.group(1)

            if re.match(r"^\s{0,2}(?:pull_request_target|workflow_run):", line):
                raise ValidationError(
                    f"{workflow.relative_to(root)}: privileged or chained trigger "
                    f"requires explicit security review: {line.strip()}"
                )

            permission_header = re.fullmatch(r"( *)permissions:\s*", line)
            if permission_header:
                indent = len(permission_header.group(1))
                if indent == 0:
                    top_level_permissions = True

                permission_entries: list[tuple[str, str]] = []
                for child in active[index + 1:]:
                    child_indent = len(child) - len(child.lstrip(" "))
                    if child_indent <= indent:
                        break
                    if child_indent != indent + 2:
                        continue
                    child_match = re.fullmatch(
                        r" *([A-Za-z0-9_-]+):\s*([A-Za-z_-]+)\s*", child
                    )
                    if child_match:
                        permission_entries.append(
                            (child_match.group(1), child_match.group(2))
                        )

                permission_keys = [key for key, _ in permission_entries]
                if len(permission_keys) != len(set(permission_keys)):
                    raise ValidationError(
                        f"{workflow.relative_to(root)}: duplicate permission keys are prohibited"
                    )
                if not permission_entries:
                    raise ValidationError(
                        f"{workflow.relative_to(root)}: permissions block must explicitly "
                        "declare read-only permissions"
                    )

                is_pages_deploy = (
                    _is_pages_deploy_permissions_block(
                        workflow, active, index, indent
                    )
                )
                if is_pages_deploy:
                    pages_deploy_permission_blocks += 1
                    expected_pages_permissions = {
                        "pages": "write",
                        "id-token": "write",
                    }
                    if (
                        pages_deploy_permission_blocks != 1
                        or len(permission_entries) != 2
                        or dict(permission_entries) != expected_pages_permissions
                    ):
                        raise ValidationError(
                            f"{workflow.relative_to(root)}: Pages deploy permissions "
                            "must contain exactly one pages: write and one id-token: write entry"
                        )
                else:
                    for permission_name, permission_value in permission_entries:
                        if permission_value not in {"read", "none"}:
                            raise ValidationError(
                                f"{workflow.relative_to(root)}: workflow permissions "
                                f"must be read-only or none, found {permission_name}: "
                                f"{permission_value}"
                            )

            if re.search(r"\bpermissions:\s*write-all\b|\bwrite-all\b", line):
                raise ValidationError(
                    f"{workflow.relative_to(root)}: write-all permissions are prohibited"
                )

            if re.match(r"^\s+uses:\s*actions/checkout@", line):
                next_step = next(
                    (
                        cursor for cursor in range(index + 1, len(active))
                        if re.match(r"^\s{6}-\s+", active[cursor])
                    ),
                    len(active),
                )
                checkout_block = active[index + 1:next_step]
                if not any(
                    re.fullmatch(r"\s+persist-credentials:\s*false\s*", item)
                    for item in checkout_block
                ):
                    raise ValidationError(
                        f"{workflow.relative_to(root)}: actions/checkout must set "
                        "persist-credentials: false"
                    )

        # Never interpolate attacker-controlled event fields directly into shell.
        untrusted_shell_context = re.compile(
            r"\$\{\{\s*github\.event\."
            r"(?:pull_request\.(?:title|body|head\.ref)|"
            r"issue\.(?:title|body)|comment\.body|review\.body|"
            r"discussion\.body|head_commit\.message)"
        )
        index = 0
        while index < len(active):
            run_match = re.match(r"^( *)(?:-\s*)?run:\s*(.*)$", active[index])
            if not run_match:
                index += 1
                continue
            indent = len(run_match.group(1))
            command = run_match.group(2)
            command_lines = [command]
            index += 1
            if command in {"|", "|-", "|+", ">", ">-", ">+"}:
                while index < len(active):
                    candidate = active[index]
                    if candidate.strip() and len(candidate) - len(candidate.lstrip(" ")) <= indent:
                        break
                    command_lines.append(candidate)
                    index += 1
            if any(untrusted_shell_context.search(item) for item in command_lines):
                raise ValidationError(
                    f"{workflow.relative_to(root)}: untrusted GitHub event data must not "
                    "be interpolated directly into a shell run command; pass it via env "
                    "and quote/validate it in the script"
                )

        if not top_level_permissions:
            raise ValidationError(
                f"{workflow.relative_to(root)}: explicit top-level read-only "
                "permissions are required"
            )


def main() -> int:
    try:
        validate_required_files()
        skill_count = validate_skills()
        skill_mirror_count = validate_agent_skill_mirrors()
        skill_reference_count = validate_agent_skill_references()
        action_pin_count = validate_workflow_action_pins()
        validate_required_ci_job_name()
        validate_required_site_ci_job_name()
        validate_workflow_security()
        external_linked_docs = validate_no_external_markdown_links()
        link_count = validate_internal_markdown_links()
    except ValidationError as error:
        print(f"ERROR: {error}", file=sys.stderr)
        return 1

    print(f"Validated {link_count} local Markdown and HTML links.")
    print(f"Validated {external_linked_docs} maintained Markdown files contain no external HTTP(S) links.")
    print(
        f"Validated {skill_count} canonical skills, {skill_mirror_count} native skill mirrors, "
        f"{skill_reference_count} AGENTS.md skill references, "
        f"{action_pin_count} pinned workflow actions and {len(REQUIRED_FILES)} required files."
    )
    print("ForgeKit repository validation passed.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
