"""Unit tests for ForgeKit's repository validator (standard library only)."""
from __future__ import annotations

import tempfile
import unittest
from pathlib import Path

from scripts.validate_repository import (
    REQUIRED_FILES,
    REQUIRED_SKILLS,
    ValidationError,
    validate_agent_skill_mirrors,
    validate_agent_skill_references,
    validate_required_files,
    validate_internal_markdown_links,
    validate_no_external_markdown_links,
    validate_skill_frontmatter,
    validate_skill_sections,
    validate_skills,
    validate_required_ci_job_name,
    validate_required_site_ci_job_name,
    validate_workflow_action_pins,
    validate_workflow_security,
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

    def test_checks_html_anchor_destinations(self) -> None:
        self.write("README.md", '<a href="docs/guide.md">Guide</a>\n')
        self.write("docs/guide.md", "# Guide\n")
        self.assertEqual(validate_internal_markdown_links(self.root), 1)

    def test_rejects_missing_html_anchor_destination(self) -> None:
        self.write("README.md", "<a href='docs/missing.md'>Missing</a>\n")
        with self.assertRaisesRegex(ValidationError, "broken local link"):
            validate_internal_markdown_links(self.root)


class ExternalMarkdownLinkPolicyTests(unittest.TestCase):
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

    def test_rejects_external_markdown_destination_in_maintained_guidance(self) -> None:
        self.write("README.md", "[Reference](https://example.invalid/guide)\n")
        with self.assertRaisesRegex(ValidationError, "external Markdown destination"):
            validate_no_external_markdown_links(self.root)

    def test_rejects_external_html_anchor_in_maintained_guidance(self) -> None:
        self.write("docs/guide.md", '<a href="https://example.invalid/">Guide</a>\n')
        with self.assertRaisesRegex(ValidationError, "external Markdown destination"):
            validate_no_external_markdown_links(self.root)

    def test_rejects_external_urls_in_dated_evidence(self) -> None:
        self.write("README.md", "# Maintained guidance\n")
        self.write(
            "docs/evidence/source-review.md",
            "[Historical source](https://example.invalid/review)\n",
        )
        with self.assertRaisesRegex(ValidationError, "external Markdown destination"):
            validate_no_external_markdown_links(self.root)

    def test_rejects_bare_external_urls_outside_code(self) -> None:
        self.write("site/README.md", "Reference: https://example.invalid/guide\\n")
        with self.assertRaisesRegex(ValidationError, "bare external URL"):
            validate_no_external_markdown_links(self.root)

    def test_ignores_external_link_examples_inside_fenced_code(self) -> None:
        fence = chr(96) * 3
        self.write(
            "docs/guide.md",
            "Example syntax:\n\n" + fence + "markdown\n"
            + "[Example](https://example.invalid/path)\n" + fence + "\n",
        )
        self.assertEqual(validate_no_external_markdown_links(self.root), 1)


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

    def test_accepts_folded_and_literal_multiline_descriptions(self) -> None:
        for marker, body in (
            (">", "  A sufficiently detailed folded description\n  spanning several lines.\n"),
            ("|", "  A sufficiently detailed literal description\n  spanning several lines.\n"),
        ):
            with self.subTest(marker=marker), tempfile.TemporaryDirectory() as temp:
                path = Path(temp) / "SKILL.md"
                path.write_text(
                    f"---\nname: sample-skill\ndescription: {marker}\n"
                    + body + "---\n",
                    encoding="utf-8",
                )
                validate_skill_frontmatter(path, "sample-skill")


    def test_accepts_compatibility_metadata(self) -> None:
        with tempfile.TemporaryDirectory() as temp:
            path = Path(temp) / "SKILL.md"
            path.write_text(
                "---\nname: sample-skill\n"
                "description: A sufficiently detailed description for this reusable skill.\n"
                "compatibility: Requires Python 3.11+ and git.\n"
                "---\n",
                encoding="utf-8",
            )
            validate_skill_frontmatter(path, "sample-skill")

    def test_rejects_compatibility_over_500_characters(self) -> None:
        with tempfile.TemporaryDirectory() as temp:
            path = Path(temp) / "SKILL.md"
            path.write_text(
                "---\nname: sample-skill\n"
                "description: A sufficiently detailed description for this reusable skill.\n"
                "compatibility: " + ("x" * 501) + "\n---\n",
                encoding="utf-8",
            )
            with self.assertRaisesRegex(ValidationError, "compatibility must not exceed 500"):
                validate_skill_frontmatter(path, "sample-skill")

    def test_rejects_empty_compatibility(self) -> None:
        with tempfile.TemporaryDirectory() as temp:
            path = Path(temp) / "SKILL.md"
            path.write_text(
                "---\nname: sample-skill\n"
                "description: A sufficiently detailed description for this reusable skill.\n"
                "compatibility: \n---\n",
                encoding="utf-8",
            )
            with self.assertRaisesRegex(ValidationError, "compatibility must not be empty"):
                validate_skill_frontmatter(path, "sample-skill")

    def test_rejects_duplicate_frontmatter_keys(self) -> None:
        with tempfile.TemporaryDirectory() as temp:
            path = Path(temp) / "SKILL.md"
            path.write_text(
                "---\nname: sample-skill\nname: sample-skill\n"
                "description: A sufficiently detailed description for this reusable skill.\n"
                "---\n",
                encoding="utf-8",
            )
            with self.assertRaisesRegex(ValidationError, "duplicate frontmatter key"):
                validate_skill_frontmatter(path, "sample-skill")

    def test_rejects_unknown_frontmatter_keys(self) -> None:
        with tempfile.TemporaryDirectory() as temp:
            path = Path(temp) / "SKILL.md"
            path.write_text(
                "---\nname: sample-skill\nextra: value\n"
                "description: A sufficiently detailed description for this reusable skill.\n"
                "---\n",
                encoding="utf-8",
            )
            with self.assertRaisesRegex(ValidationError, "unsupported frontmatter key"):
                validate_skill_frontmatter(path, "sample-skill")

    def test_rejects_missing_description(self) -> None:
        with tempfile.TemporaryDirectory() as temp:
            path = Path(temp) / "SKILL.md"
            path.write_text("---\nname: sample-skill\n---\n", encoding="utf-8")
            with self.assertRaisesRegex(ValidationError, "missing required frontmatter"):
                validate_skill_frontmatter(path, "sample-skill")

    def test_rejects_tab_indentation(self) -> None:
        with tempfile.TemporaryDirectory() as temp:
            path = Path(temp) / "SKILL.md"
            path.write_text(
                "---\nname: sample-skill\ndescription: |\n"
                "\tA sufficiently detailed description for this reusable skill.\n"
                "---\n",
                encoding="utf-8",
            )
            with self.assertRaisesRegex(ValidationError, "tabs are not allowed"):
                validate_skill_frontmatter(path, "sample-skill")

    def test_rejects_under_indented_description_block(self) -> None:
        with tempfile.TemporaryDirectory() as temp:
            path = Path(temp) / "SKILL.md"
            path.write_text(
                "---\nname: sample-skill\ndescription: |\n"
                " A sufficiently detailed description for this reusable skill.\n"
                "---\n",
                encoding="utf-8",
            )
            with self.assertRaisesRegex(ValidationError, "indented by at least two spaces"):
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


    def test_accepts_agent_skills_license_and_metadata(self) -> None:
        with tempfile.TemporaryDirectory() as temp:
            path = Path(temp) / "SKILL.md"
            path.write_text(
                "---\nname: research-and-documentation\n"
                "description: A sufficiently detailed description for this reusable skill.\n"
                "license: MIT\nmetadata:\n  author: ForgeKit\n  version: \"1.0.0\"\n"
                "---\n",
                encoding="utf-8",
            )
            validate_skill_frontmatter(path, "research-and-documentation")

    def test_rejects_agent_skill_without_version_metadata(self) -> None:
        with tempfile.TemporaryDirectory() as temp:
            path = Path(temp) / "SKILL.md"
            path.write_text(
                "---\nname: research-and-documentation\n"
                "description: A sufficiently detailed description for this reusable skill.\n"
                "license: MIT\nmetadata:\n  author: ForgeKit\n"
                "---\n",
                encoding="utf-8",
            )
            with self.assertRaisesRegex(ValidationError, "metadata must include author and version"):
                validate_skill_frontmatter(path, "research-and-documentation")

    def test_rejects_non_semver_skill_versions(self) -> None:
        invalid_versions = ("01.0.0", "1.00.0", "1.0.00", "1.0", "v1.0.0", "1.0.0-beta")
        for version in invalid_versions:
            with self.subTest(version=version), tempfile.TemporaryDirectory() as temp:
                path = Path(temp) / "SKILL.md"
                path.write_text(
                    "---\nname: research-and-documentation\n"
                    "description: A sufficiently detailed description for this reusable skill.\n"
                    "license: MIT\nmetadata:\n  author: ForgeKit\n"
                    f'  version: "{version}"\n'
                    "---\n",
                    encoding="utf-8",
                )
                with self.assertRaisesRegex(ValidationError, "MAJOR.MINOR.PATCH"):
                    validate_skill_frontmatter(path, "research-and-documentation")

    def test_accepts_zero_components_in_semver_skill_version(self) -> None:
        for version in ("0.0.0", "1.0.0", "10.2.3"):
            with self.subTest(version=version), tempfile.TemporaryDirectory() as temp:
                path = Path(temp) / "SKILL.md"
                path.write_text(
                    "---\nname: research-and-documentation\n"
                    "description: A sufficiently detailed description for this reusable skill.\n"
                    "license: MIT\nmetadata:\n  author: ForgeKit\n"
                    f'  version: "{version}"\n'
                    "---\n",
                    encoding="utf-8",
                )
                validate_skill_frontmatter(path, "research-and-documentation")

    def test_accepts_skill_quality_contract_sections(self) -> None:
        with tempfile.TemporaryDirectory() as temp:
            path = Path(temp) / "SKILL.md"
            path.write_text(
                "# Example Skill\n\n"
                "## Inputs\nContext.\n"
                "## Outputs\nArtifact.\n"
                "## Completion criteria\nEvidence.\n"
                "## Stop and escalate\nRisk.\n"
                "## Not a substitute for\nBoundaries.\n",
                encoding="utf-8",
            )
            validate_skill_sections(path)

    def test_ignores_contract_headings_inside_code_fences(self) -> None:
        with tempfile.TemporaryDirectory() as temp:
            path = Path(temp) / "SKILL.md"
            path.write_text(
                "~~~markdown\n"
                "## Inputs\nFake\n"
                "## Outputs\nFake\n"
                "## Completion criteria\nFake\n"
                "## Stop and escalate\nFake\n"
                "## Not a substitute for\nFake\n"
                "~~~\n",
                encoding="utf-8",
            )
            with self.assertRaisesRegex(ValidationError, "missing or empty"):
                validate_skill_sections(path)

    def test_accepts_contract_content_under_subheadings(self) -> None:
        with tempfile.TemporaryDirectory() as temp:
            path = Path(temp) / "SKILL.md"
            path.write_text(
                "## Inputs\n"
                "### Required context\nProject brief.\n"
                "## Outputs\nArtifact.\n"
                "## Completion criteria\nEvidence.\n"
                "## Stop and escalate\nRisk.\n"
                "## Not a substitute for\nBoundaries.\n",
                encoding="utf-8",
            )
            validate_skill_sections(path)

    def test_rejects_empty_contract_section(self) -> None:
        with tempfile.TemporaryDirectory() as temp:
            path = Path(temp) / "SKILL.md"
            path.write_text(
                "## Inputs\n\n"
                "## Outputs\nArtifact.\n"
                "## Completion criteria\nEvidence.\n"
                "## Stop and escalate\nRisk.\n"
                "## Not a substitute for\nBoundaries.\n",
                encoding="utf-8",
            )
            with self.assertRaisesRegex(ValidationError, "Inputs"):
                validate_skill_sections(path)


    def test_rejects_skill_missing_quality_contract_section(self) -> None:
        with tempfile.TemporaryDirectory() as temp:
            path = Path(temp) / "SKILL.md"
            path.write_text(
                "## Inputs\nContext.\n"
                "## Outputs\nArtifact.\n"
                "## Completion criteria\nEvidence.\n"
                "## Stop and escalate\nRisk.\n",
                encoding="utf-8",
            )
            with self.assertRaisesRegex(ValidationError, "Not a substitute for"):
                validate_skill_sections(path)

    def test_all_required_skills_have_frontmatter(self) -> None:
        repo_root = Path(__file__).resolve().parents[1]
        self.assertGreaterEqual(validate_skills(repo_root), 5)


class WorkflowSecurityValidationTests(unittest.TestCase):
    def write_workflow(
        self, root: Path, content: str, filename: str = "ci.yml"
    ) -> None:
        workflow = root / ".github" / "workflows"
        workflow.mkdir(parents=True, exist_ok=True)
        (workflow / filename).write_text(content, encoding="utf-8")

    def pages_workflow(self, deploy_permissions: str = (
        "      pages: write\n"
        "      id-token: write\n"
    )) -> str:
        return (
            "name: Pages\n"
            "on:\n  workflow_dispatch:\n"
            "permissions:\n  contents: read\n  pages: read\n"
            "jobs:\n"
            "  build:\n"
            "    runs-on: ubuntu-latest\n"
            "    steps:\n"
            "      - name: Checkout\n"
            "        uses: actions/checkout@0123456789abcdef0123456789abcdef01234567\n"
            "        with:\n"
            "          persist-credentials: false\n"
            "  deploy:\n"
            "    needs: build\n"
            "    runs-on: ubuntu-latest\n"
            "    permissions:\n"
            + deploy_permissions
            + "    steps:\n"
            "      - name: Deploy\n"
            "        run: echo deploy\n"
        )

    def safe_workflow(self) -> str:
        return (
            "name: CI\n"
            "on:\n  pull_request:\n    branches: [main]\n"
            "permissions:\n  contents: read\n"
            "jobs:\n  test:\n    runs-on: ubuntu-latest\n"
            "    steps:\n      - name: Checkout\n"
            "        uses: actions/checkout@0123456789abcdef0123456789abcdef01234567\n"
            "        with:\n          persist-credentials: false\n"
        )

    def test_accepts_least_privilege_workflow(self) -> None:
        with tempfile.TemporaryDirectory() as temp:
            root = Path(temp)
            self.write_workflow(root, self.safe_workflow())
            validate_workflow_security(root)


    def test_accepts_exact_pages_deploy_permissions(self) -> None:
        with tempfile.TemporaryDirectory() as temp:
            root = Path(temp)
            self.write_workflow(root, self.pages_workflow(), "pages.yml")
            validate_workflow_security(root)

    def test_rejects_pages_write_outside_deploy_job(self) -> None:
        with tempfile.TemporaryDirectory() as temp:
            root = Path(temp)
            workflow = self.pages_workflow().replace(
                "  build:\n",
                "  build:\n"
                "    permissions:\n"
                "      pages: write\n"
                "      id-token: write\n",
            )
            self.write_workflow(root, workflow, "pages.yml")
            with self.assertRaisesRegex(ValidationError, "must be read-only"):
                validate_workflow_security(root)

    def test_accepts_scoped_pages_permissions_in_site_ci(self) -> None:
        with tempfile.TemporaryDirectory() as temp:
            root = Path(temp)
            self.write_workflow(root, self.pages_workflow(), "site-ci.yml")
            validate_workflow_security(root)

    def test_rejects_pages_permissions_in_unrelated_workflow(self) -> None:
        with tempfile.TemporaryDirectory() as temp:
            root = Path(temp)
            self.write_workflow(root, self.pages_workflow(), "other.yml")
            with self.assertRaisesRegex(ValidationError, "must be read-only"):
                validate_workflow_security(root)

    def test_rejects_other_write_scope_in_pages_deploy_job(self) -> None:
        with tempfile.TemporaryDirectory() as temp:
            root = Path(temp)
            permissions = (
                "      pages: write\n"
                "      id-token: write\n"
                "      contents: write\n"
            )
            self.write_workflow(
                root, self.pages_workflow(permissions), "pages.yml"
            )
            with self.assertRaisesRegex(ValidationError, "Pages deploy permissions"):
                validate_workflow_security(root)

    def test_rejects_duplicate_pages_permission_in_deploy_job(self) -> None:
        with tempfile.TemporaryDirectory() as temp:
            root = Path(temp)
            permissions = (
                "      pages: write\n"
                "      pages: write\n"
                "      id-token: write\n"
            )
            self.write_workflow(
                root, self.pages_workflow(permissions), "pages.yml"
            )
            with self.assertRaisesRegex(ValidationError, "duplicate permission keys"):
                validate_workflow_security(root)

    def test_rejects_write_permissions(self) -> None:
        with tempfile.TemporaryDirectory() as temp:
            root = Path(temp)
            self.write_workflow(root, self.safe_workflow().replace(
                "contents: read", "contents: write"
            ))
            with self.assertRaisesRegex(ValidationError, "must be read-only"):
                validate_workflow_security(root)

    def test_rejects_pull_request_target_trigger(self) -> None:
        with tempfile.TemporaryDirectory() as temp:
            root = Path(temp)
            self.write_workflow(root, self.safe_workflow().replace(
                "pull_request:", "pull_request_target:"
            ))
            with self.assertRaisesRegex(ValidationError, "requires explicit security review"):
                validate_workflow_security(root)

    def test_rejects_workflow_run_trigger(self) -> None:
        with tempfile.TemporaryDirectory() as temp:
            root = Path(temp)
            self.write_workflow(root, self.safe_workflow().replace(
                "pull_request:", "workflow_run:"
            ))
            with self.assertRaisesRegex(ValidationError, "requires explicit security review"):
                validate_workflow_security(root)

    def test_rejects_untrusted_event_interpolation_in_shell(self) -> None:
        with tempfile.TemporaryDirectory() as temp:
            root = Path(temp)
            workflow = self.safe_workflow().replace(
                "persist-credentials: false\n",
                "persist-credentials: false\n"
                "      - name: Unsafe shell interpolation\n"
                "        run: echo \"${{ github.event.pull_request.title }}\"\n"
            )
            self.write_workflow(root, workflow)
            with self.assertRaisesRegex(ValidationError, "must not be interpolated directly"):
                validate_workflow_security(root)

    def test_requires_top_level_permissions(self) -> None:
        with tempfile.TemporaryDirectory() as temp:
            root = Path(temp)
            self.write_workflow(root, self.safe_workflow().replace(
                "permissions:\n  contents: read\n", ""
            ))
            with self.assertRaisesRegex(ValidationError, "explicit top-level"):
                validate_workflow_security(root)

    def test_requires_checkout_credentials_to_be_disabled(self) -> None:
        with tempfile.TemporaryDirectory() as temp:
            root = Path(temp)
            self.write_workflow(root, self.safe_workflow().replace(
                "persist-credentials: false", "persist-credentials: true"
            ))
            with self.assertRaisesRegex(ValidationError, "persist-credentials: false"):
                validate_workflow_security(root)


class AgentSkillMirrorTests(unittest.TestCase):
    def setUp(self) -> None:
        self.temp_dir = tempfile.TemporaryDirectory()
        self.root = Path(self.temp_dir.name)
        for skill_name in sorted(REQUIRED_SKILLS):
            canonical = self.root / "skills" / skill_name / "SKILL.md"
            canonical.parent.mkdir(parents=True, exist_ok=True)
            canonical.write_text(
                f"---\nname: {skill_name}\ndescription: Canonical skill.\n---\n",
                encoding="utf-8",
            )
            for location in (".agents/skills", ".github/skills"):
                mirror = self.root / location / skill_name / "SKILL.md"
                mirror.parent.mkdir(parents=True, exist_ok=True)
                mirror.write_bytes(canonical.read_bytes())

    def tearDown(self) -> None:
        self.temp_dir.cleanup()

    def test_accepts_byte_identical_native_skill_mirrors(self) -> None:
        self.assertEqual(validate_agent_skill_mirrors(self.root), 10)

    def test_rejects_stale_native_skill_mirror(self) -> None:
        mirror = self.root / ".agents/skills" / sorted(REQUIRED_SKILLS)[0] / "SKILL.md"
        mirror.write_text(mirror.read_text(encoding="utf-8") + "# stale\n", encoding="utf-8")
        with self.assertRaisesRegex(ValidationError, "out of sync"):
            validate_agent_skill_mirrors(self.root)

    def test_rejects_missing_native_skill_mirror(self) -> None:
        mirror = self.root / ".github/skills" / sorted(REQUIRED_SKILLS)[0] / "SKILL.md"
        mirror.unlink()
        with self.assertRaisesRegex(ValidationError, "missing agent skill mirror"):
            validate_agent_skill_mirrors(self.root)


class AgentInstructionQualityTests(unittest.TestCase):
    def setUp(self) -> None:
        self.root = Path(__file__).resolve().parents[1]
        self.instructions = (self.root / "AGENTS.md").read_text(encoding="utf-8")

    def test_root_agent_instructions_have_a_first_contact_contract(self) -> None:
        self.assertIn("## First contact: orient before acting", self.instructions)
        self.assertIn("nested or path-specific instructions", self.instructions)
        self.assertIn("git status --short --branch", self.instructions)
        self.assertIn("git ls-files --others --exclude-standard", self.instructions)
        self.assertIn("Review untracked files separately", self.instructions)
        self.assertIn("docs/AI-AGENT-GUIDE.md", self.instructions)
        self.assertIn("Known Failures and Engineering Lessons", self.instructions)
        self.assertIn("Choose verification before implementation", self.instructions)

    def test_agent_instructions_match_the_approved_site_design_baseline(self) -> None:
        site_design = (self.root / "site" / "DESIGN.md").read_text(encoding="utf-8")
        self.assertIn("Status: Approved baseline", site_design)
        self.assertIn("approved site-specific design baseline", self.instructions)
        self.assertNotIn("as a draft evidence record", self.instructions)

    def test_agent_instructions_name_the_required_ci_checks(self) -> None:
        self.assertIn("Validate repository structure, skills and tests", self.instructions)
        self.assertIn("Build and test documentation site", self.instructions)
        self.assertIn("current PR head SHA", self.instructions)

    def test_instruction_authority_separates_conflicts_from_permissions(self) -> None:
        self.assertIn("## Instruction authority and permission", self.instructions)
        self.assertIn("Permission is action-specific", self.instructions)
        self.assertIn("Authorization for one action does not imply authorization", self.instructions)
        self.assertIn("Do not silently bypass a repository security or approval control", self.instructions)

    def test_out_of_scope_findings_do_not_expand_the_task(self) -> None:
        self.assertIn("Report material out-of-scope defects", self.instructions)
        self.assertIn("Do not silently fix, refactor", self.instructions)

    def test_automated_enforcement_and_local_preferences_are_routed_correctly(self) -> None:
        self.assertIn("Keep durable, shared project rules in version-controlled canonical guidance", self.instructions)
        self.assertIn("user-local or gitignored agent configuration", self.instructions)
        self.assertIn("Prefer existing validators, tests, formatters and CI", self.instructions)

    def test_instruction_portability_guide_is_vendor_neutral(self) -> None:
        guide = (self.root / "docs" / "AI-AGENT-COMPATIBILITY.md").read_text(encoding="utf-8")
        self.assertIn("One canonical source", guide)
        self.assertIn("Verify the active environment", guide)
        self.assertIn("Preserve dated historical evidence", guide)
        for vendor in ("Claude", "Gemini", "Codex", "Ollama", "Cursor", "Copilot",
                       "OpenCode", "Cline", "Aider", "Windsurf", "Devin", "ChatGPT"):
            self.assertNotIn(vendor, guide)

    def test_vendor_named_instruction_adapters_are_not_required(self) -> None:
        from scripts.validate_repository import REQUIRED_FILES
        self.assertNotIn("CLAUDE.md", REQUIRED_FILES)
        self.assertNotIn("GEMINI.md", REQUIRED_FILES)
        self.assertFalse((self.root / "CLAUDE.md").exists())
        self.assertFalse((self.root / "GEMINI.md").exists())


class RepositoryConfigurationValidationTests(unittest.TestCase):
    def test_validates_all_required_agent_skill_references(self) -> None:
        with tempfile.TemporaryDirectory() as temp:
            root = Path(temp)
            names = (
                "research-and-documentation",
                "spec-driven-development",
                "debug-and-verify",
                "production-code-review",
                "threat-modeling",
            )
            references = []
            for name in names:
                skill = root / "skills" / name / "SKILL.md"
                skill.parent.mkdir(parents=True)
                skill.write_text(f"---\nname: {name}\n---\n", encoding="utf-8")
                references.append(f"- skills/{name}/SKILL.md")
            (root / "AGENTS.md").write_text("\n".join(references) + "\n", encoding="utf-8")
            self.assertEqual(validate_agent_skill_references(root), 5)

    def test_rejects_incomplete_agent_skill_reference_list(self) -> None:
        with tempfile.TemporaryDirectory() as temp:
            root = Path(temp)
            (root / "AGENTS.md").write_text(
                "- skills/research-and-documentation/SKILL.md\n",
                encoding="utf-8",
            )
            with self.assertRaisesRegex(ValidationError, "required skill references missing"):
                validate_agent_skill_references(root)

    def test_rejects_missing_agent_skill_file(self) -> None:
        with tempfile.TemporaryDirectory() as temp:
            root = Path(temp)
            names = (
                "research-and-documentation",
                "spec-driven-development",
                "debug-and-verify",
                "production-code-review",
                "threat-modeling",
            )
            references = []
            for name in names:
                skill = root / "skills" / name / "SKILL.md"
                skill.parent.mkdir(parents=True)
                if name != "threat-modeling":
                    skill.write_text(f"---\nname: {name}\n---\n", encoding="utf-8")
                references.append(f"- skills/{name}/SKILL.md")
            (root / "AGENTS.md").write_text("\n".join(references) + "\n", encoding="utf-8")
            with self.assertRaisesRegex(ValidationError, "referenced skill file is missing"):
                validate_agent_skill_references(root)

    def test_accepts_canonical_required_ci_job_name(self) -> None:
        with tempfile.TemporaryDirectory() as temp:
            root = Path(temp)
            workflow = root / ".github" / "workflows"
            workflow.mkdir(parents=True)
            (workflow / "ci.yml").write_text(
                "jobs:\n"
                "  repository-validation:\n"
                "    name: Validate repository structure, skills and tests\n"
                "    runs-on: ubuntu-latest\n",
                encoding="utf-8",
            )
            validate_required_ci_job_name(root)

    def test_rejects_changed_required_ci_job_name(self) -> None:
        with tempfile.TemporaryDirectory() as temp:
            root = Path(temp)
            workflow = root / ".github" / "workflows"
            workflow.mkdir(parents=True)
            (workflow / "ci.yml").write_text(
                "jobs:\n"
                "  repository-validation:\n"
                "    name: Renamed check\n",
                encoding="utf-8",
            )
            with self.assertRaisesRegex(ValidationError, "required job name"):
                validate_required_ci_job_name(root)

    def test_accepts_canonical_required_site_ci_job_name(self) -> None:
        with tempfile.TemporaryDirectory() as temp:
            root = Path(temp)
            workflow = root / ".github" / "workflows"
            workflow.mkdir(parents=True)
            (workflow / "site-ci.yml").write_text(
                "jobs:\n"
                "  site-validation:\n"
                "    name: Build and test documentation site\n"
                "    runs-on: ubuntu-latest\n",
                encoding="utf-8",
            )
            validate_required_site_ci_job_name(root)

    def test_rejects_changed_required_site_ci_job_name(self) -> None:
        with tempfile.TemporaryDirectory() as temp:
            root = Path(temp)
            workflow = root / ".github" / "workflows"
            workflow.mkdir(parents=True)
            (workflow / "site-ci.yml").write_text(
                "jobs:\n"
                "  site-validation:\n"
                "    name: Renamed site check\n",
                encoding="utf-8",
            )
            with self.assertRaisesRegex(ValidationError, "required job name"):
                validate_required_site_ci_job_name(root)

    def test_rejects_missing_site_ci_workflow(self) -> None:
        with tempfile.TemporaryDirectory() as temp:
            with self.assertRaisesRegex(ValidationError, "site-ci.yml is missing"):
                validate_required_site_ci_job_name(Path(temp))

    def test_accepts_full_sha_pinned_workflow_actions(self) -> None:
        with tempfile.TemporaryDirectory() as temp:
            root = Path(temp)
            workflow = root / ".github" / "workflows"
            workflow.mkdir(parents=True)
            (workflow / "ci.yml").write_text(
                "steps:\n  - uses: actions/checkout@0123456789abcdef0123456789abcdef01234567\n"
                "  - uses: ./local-action\n",
                encoding="utf-8",
            )
            self.assertEqual(validate_workflow_action_pins(root), 1)

    def test_rejects_tag_pinned_workflow_action(self) -> None:
        with tempfile.TemporaryDirectory() as temp:
            root = Path(temp)
            workflow = root / ".github" / "workflows"
            workflow.mkdir(parents=True)
            (workflow / "ci.yml").write_text(
                "steps:\n  - uses: actions/checkout@v4\n",
                encoding="utf-8",
            )
            with self.assertRaisesRegex(ValidationError, "full 40-character commit SHA"):
                validate_workflow_action_pins(root)


class RequiredFileValidationTests(unittest.TestCase):
    def test_resource_evaluation_template_is_required(self) -> None:
        self.assertIn("templates/resource-evaluation.md", REQUIRED_FILES)
        with tempfile.TemporaryDirectory() as temp:
            root = Path(temp)
            for relative in REQUIRED_FILES:
                path = root / relative
                path.parent.mkdir(parents=True, exist_ok=True)
                path.touch()
            (root / "templates" / "resource-evaluation.md").unlink()
            with self.assertRaisesRegex(ValidationError, "templates/resource-evaluation.md"):
                validate_required_files(root)


if __name__ == "__main__":
    unittest.main()
