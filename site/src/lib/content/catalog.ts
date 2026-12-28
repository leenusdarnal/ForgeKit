export type ContentSection = 'guides' | 'skills' | 'templates' | 'examples' | 'about';
export type JourneyStage = 'Understand' | 'Plan' | 'Build' | 'Verify' | 'Maintain';

export interface ContentRecord {
  section: ContentSection;
  slug: string;
  sourcePath: string;
  summary: string;
  related: string[];
  journeyStage?: JourneyStage;
  updatedAt?: string;
}

export const contentCatalog: ContentRecord[] = [
  { section: 'guides', slug: 'first-project-workflow', sourcePath: 'docs/FIRST-PROJECT-WORKFLOW.md', summary: 'The shortest practical path from a new idea to a well-started project.', journeyStage: 'Understand', related: ['guides/product-charter', 'guides/project-starter-guide', 'templates/project-brief'] },
  { section: 'guides', slug: 'product-charter', sourcePath: 'docs/PRODUCT-CHARTER.md', summary: 'ForgeKit’s purpose, boundaries and technology-neutral engineering principles.', journeyStage: 'Understand', related: ['guides/first-project-workflow', 'guides/project-starter-guide'] },
  { section: 'guides', slug: 'project-starter-guide', sourcePath: 'docs/PROJECT-STARTER-GUIDE.md', summary: 'The complete project lifecycle guide, from discovery to maintenance.', journeyStage: 'Plan', related: ['guides/architecture', 'guides/stack-selection', 'guides/quality-gates'] },
  { section: 'guides', slug: 'ai-agent-guide', sourcePath: 'docs/AI-AGENT-GUIDE.md', summary: 'A concise operating workflow for AI coding agents: inspect, plan, use tools safely, implement, verify and report.', journeyStage: 'Build', related: ['guides/agent-design-guide', 'guides/ai-agent-compatibility', 'guides/skill-usage-and-quality', 'templates/agent-instructions'] },
  { section: 'guides', slug: 'ai-agent-compatibility', sourcePath: 'docs/AI-AGENT-COMPATIBILITY.md', summary: 'Adapt instructions and workflows across different coding-agent environments.', updatedAt: '2026-12-16', related: ['guides/ai-agent-guide', 'guides/skill-usage-and-quality'] },
  { section: 'guides', slug: 'skill-usage-and-quality', sourcePath: 'docs/SKILL-USAGE-AND-QUALITY.md', summary: 'Choose and apply ForgeKit skills using their required inputs, outputs and quality contracts.', journeyStage: 'Build', related: ['guides/ai-agent-guide', 'skills/spec-driven-development'] },
  { section: 'guides', slug: 'make-no-mistakes', sourcePath: 'docs/MAKE-NO-MISTAKES.md', summary: 'A concise contributor standard for safe scope, visible uncertainty, verification and honest reporting.', journeyStage: 'Verify', related: ['guides/quality-gates', 'skills/debug-and-verify', 'skills/production-code-review'] },
  { section: 'guides', slug: 'known-failures', sourcePath: 'docs/KNOWN-FAILURES.md', summary: 'A lightweight, evidence-backed memory of recurring engineering failures and the prevention steps agents should reuse.', journeyStage: 'Verify', related: ['guides/make-no-mistakes', 'guides/quality-gates', 'skills/debug-and-verify', 'templates/verification-report'] },
  { section: 'guides', slug: 'stack-selection', sourcePath: 'docs/STACK-SELECTION.md', summary: 'Select technologies from project requirements, evidence and operational trade-offs.', journeyStage: 'Plan', related: ['guides/architecture', 'guides/project-starter-guide'] },
  { section: 'guides', slug: 'architecture', sourcePath: 'docs/ARCHITECTURE.md', summary: 'Design clear boundaries, interfaces and data flows before implementation.', journeyStage: 'Plan', related: ['guides/stack-selection', 'guides/security-and-supply-chain'] },
  { section: 'guides', slug: 'quality-gates', sourcePath: 'docs/QUALITY-GATES.md', summary: 'Use practical tests, review and verification gates before release.', journeyStage: 'Verify', related: ['guides/make-no-mistakes', 'skills/production-code-review', 'templates/verification-report'] },
  { section: 'guides', slug: 'quality-observability', sourcePath: 'docs/QUALITY-OBSERVABILITY.md', summary: 'Review mobile and desktop Lighthouse baselines without adding score gates to required pull-request CI.', journeyStage: 'Verify', related: ['guides/quality-gates', 'guides/github-pages-deployment'] },
  { section: 'guides', slug: 'feedback-triage', sourcePath: 'docs/FEEDBACK-TRIAGE.md', summary: 'Review reader feedback with evidence and improve guidance without turning one project preference into a universal rule.', related: ['guides/product-charter', 'guides/make-no-mistakes', 'guides/quality-gates'] },
  { section: 'guides', slug: 'cross-agent-skill-revalidation', sourcePath: 'docs/CROSS-AGENT-SKILL-REVALIDATION.md', summary: 'Run reproducible, evidence-based skill checks across agent configurations without confusing reading, loading and application.', related: ['guides/skill-usage-and-quality', 'guides/ai-agent-compatibility'] },
  { section: 'guides', slug: 'security-and-supply-chain', sourcePath: 'docs/SECURITY-AND-SUPPLY-CHAIN.md', summary: 'Identify trust boundaries and manage dependencies, permissions and supply-chain risk.', related: ['guides/architecture', 'skills/threat-modeling'] },
  { section: 'guides', slug: 'mcp-connections', sourcePath: 'docs/MCP-CONNECTIONS.md', summary: 'Connect optional tools and services without making them mandatory dependencies.', related: ['guides/ai-agent-guide', 'guides/security-and-supply-chain'] },
  { section: 'guides', slug: 'maintenance-and-retirement', sourcePath: 'docs/MAINTENANCE-AND-RETIREMENT.md', summary: 'Keep software maintained, hand it over responsibly or retire it safely.', journeyStage: 'Maintain', related: ['templates/maintenance-review', 'templates/project-retirement'] },
  { section: 'guides', slug: 'interface-design-and-data-visualization', sourcePath: 'docs/INTERFACE-DESIGN-AND-DATA-VISUALIZATION.md', summary: 'Design readable, accessible interfaces and choose data visualizations that answer real questions.', journeyStage: 'Build', related: ['guides/first-project-workflow', 'guides/quality-gates', 'guides/security-and-supply-chain'] },
  { section: 'guides', slug: 'design-system-guide', sourcePath: 'docs/DESIGN-SYSTEM-GUIDE.md', summary: 'Give people and agents practical principles for visual hierarchy, composition, interaction states and visual review.', journeyStage: 'Build', related: ['guides/design-specification-guide', 'guides/design-specification-standard', 'guides/agent-design-guide', 'guides/interface-design-and-data-visualization', 'guides/quality-gates'] },
  { section: 'guides', slug: 'design-specification-standard', sourcePath: 'docs/DESIGN-SPECIFICATION-STANDARD.md', summary: 'Define a proportionate, evidence-based project design specification without creating a competing design system.', journeyStage: 'Build', related: ['guides/agent-design-guide', 'guides/design-specification-guide', 'templates/design-specification', 'guides/design-system-guide'] },
  { section: 'guides', slug: 'agent-design-guide', sourcePath: 'docs/AGENT-DESIGN-GUIDE.md', summary: 'A concise operational workflow for agents changing user interfaces and project design specifications.', journeyStage: 'Build', related: ['guides/design-specification-standard', 'templates/design-specification', 'guides/design-system-guide'] },
  { section: 'guides', slug: 'design-specification-guide', sourcePath: 'docs/DESIGN-SPECIFICATION-GUIDE.md', summary: 'A human-readable guide to creating, reviewing, approving and maintaining a project design specification.', journeyStage: 'Build', related: ['guides/design-specification-standard', 'templates/design-specification', 'guides/design-system-guide'] },
  { section: 'templates', slug: 'design-specification', sourcePath: 'templates/DESIGN.md', summary: 'An optional project design specification template for recording visual and interaction decisions that matter.', related: ['guides/design-specification-standard', 'guides/first-project-workflow'] },
  { section: 'guides', slug: 'github-pages-deployment', sourcePath: 'docs/GITHUB-PAGES-DEPLOYMENT.md', summary: 'Configure GitHub Pages, understand automatic publishing and use the owner-triggered manual recovery workflow.', journeyStage: 'Maintain', related: ['guides/quality-gates', 'guides/maintenance-and-retirement'] },
  { section: 'skills', slug: 'research-and-documentation', sourcePath: 'skills/research-and-documentation/SKILL.md', summary: 'Research requirements and verify facts, versions and technical constraints.', related: ['guides/stack-selection', 'guides/security-and-supply-chain'] },
  { section: 'skills', slug: 'spec-driven-development', sourcePath: 'skills/spec-driven-development/SKILL.md', summary: 'Turn outcomes into requirements, decisions, acceptance criteria and delivery plans.', related: ['templates/feature-spec', 'templates/project-plan'] },
  { section: 'skills', slug: 'debug-and-verify', sourcePath: 'skills/debug-and-verify/SKILL.md', summary: 'Find root causes, fix them narrowly and prove the result with verification.', related: ['guides/make-no-mistakes', 'templates/verification-report'] },
  { section: 'skills', slug: 'production-code-review', sourcePath: 'skills/production-code-review/SKILL.md', summary: 'Review correctness, security, reliability, accessibility and release readiness.', related: ['guides/quality-gates', 'guides/security-and-supply-chain'] },
  { section: 'skills', slug: 'threat-modeling', sourcePath: 'skills/threat-modeling/SKILL.md', summary: 'Identify assets, trust boundaries, threats, mitigations and verification steps.', related: ['guides/security-and-supply-chain', 'guides/architecture'] },
  { section: 'templates', slug: 'project-brief', sourcePath: 'templates/project-brief.md', summary: 'Capture the project outcome, users, constraints and success measures.', journeyStage: 'Understand', related: ['guides/first-project-workflow', 'templates/agent-instructions'] },
  { section: 'templates', slug: 'resource-evaluation', sourcePath: 'templates/resource-evaluation.md', summary: 'Evaluate third-party dependencies, skills and services before adoption, including licence, security, compatibility, cost and rollback.', related: ['guides/security-and-supply-chain', 'guides/stack-selection', 'guides/first-project-workflow'] },
  { section: 'templates', slug: 'agent-instructions', sourcePath: 'templates/agent-instructions.md', summary: 'Adapt a reusable instruction file to a project and its chosen AI agent.', related: ['guides/ai-agent-guide', 'guides/ai-agent-compatibility'] },
  { section: 'templates', slug: 'project-kickoff-prompt', sourcePath: 'templates/project-kickoff-prompt.md', summary: 'Start an AI-assisted project with a focused repository inspection and planning prompt.', journeyStage: 'Build', related: ['guides/project-starter-guide', 'templates/project-plan'] },
  { section: 'templates', slug: 'project-plan', sourcePath: 'templates/project-plan.md', summary: 'Break delivery into small, verifiable phases with explicit acceptance criteria.', journeyStage: 'Plan', related: ['skills/spec-driven-development', 'templates/feature-spec'] },
  { section: 'templates', slug: 'feature-spec', sourcePath: 'templates/feature-spec.md', summary: 'Specify a feature through user outcomes, behavior and testable acceptance criteria.', related: ['skills/spec-driven-development', 'templates/decision-record'] },
  { section: 'templates', slug: 'decision-record', sourcePath: 'templates/decision-record.md', summary: 'Record a technical decision, its alternatives, trade-offs and consequences.', related: ['guides/architecture', 'guides/stack-selection'] },
  { section: 'templates', slug: 'bug-report', sourcePath: 'templates/bug-report.md', summary: 'Describe a defect with reproducible steps, expected behavior and evidence.', related: ['skills/debug-and-verify', 'templates/verification-report'] },
  { section: 'templates', slug: 'verification-report', sourcePath: 'templates/verification-report.md', summary: 'Record which checks ran, their results and any remaining limitations.', journeyStage: 'Verify', related: ['guides/quality-gates', 'skills/debug-and-verify'] },
  { section: 'templates', slug: 'release-checklist', sourcePath: 'templates/release-checklist.md', summary: 'Confirm release readiness, ownership, rollback and known limitations.', journeyStage: 'Verify', related: ['guides/quality-gates', 'templates/project-handover'] },
  { section: 'templates', slug: 'project-handover', sourcePath: 'templates/project-handover.md', summary: 'Transfer project knowledge, operations and responsibilities clearly.', journeyStage: 'Maintain', related: ['guides/maintenance-and-retirement', 'templates/maintenance-review'] },
  { section: 'templates', slug: 'maintenance-review', sourcePath: 'templates/maintenance-review.md', summary: 'Review dependencies, reliability, security and future maintenance needs.', journeyStage: 'Maintain', related: ['guides/maintenance-and-retirement', 'templates/project-retirement'] },
  { section: 'templates', slug: 'project-retirement', sourcePath: 'templates/project-retirement.md', summary: 'Retire a project while protecting data, users and operational continuity.', related: ['guides/maintenance-and-retirement', 'templates/maintenance-review'] },
  { section: 'examples', slug: 'end-to-end-project-lifecycle', sourcePath: 'examples/end-to-end-project-lifecycle.md', summary: 'Follow a worked example from project brief through verification and handover.', related: ['guides/project-starter-guide', 'templates/project-brief', 'templates/verification-report'] },
  { section: 'examples', slug: 'design-specification-workflow-exercises', sourcePath: 'examples/design-specification-workflow-exercises.md', summary: 'Three proportionate design specification exercises for a dashboard, documentation site and small utility.', related: ['guides/design-specification-standard', 'guides/ai-agent-guide', 'templates/design-specification'] },
  { section: 'about', slug: 'repository-roadmap', sourcePath: 'docs/REPOSITORY-ROADMAP.md', summary: 'See the current ForgeKit roadmap and its evidence-based completion criteria.', updatedAt: '2026-12-19', related: ['guides/product-charter', 'guides/quality-gates'] },
  { section: 'guides', slug: 'release-policy', sourcePath: 'docs/RELEASE-POLICY.md', summary: 'Understand ForgeKit versioning, release readiness, changelog and tag conventions.', updatedAt: '2026-12-16', related: ['guides/quality-gates', 'guides/maintenance-and-retirement'] },

];

export function assertUniqueContentRoutes(records: readonly ContentRecord[]): void {
  const routeKeys = new Set<string>();
  const sourcePaths = new Set<string>();

  for (const record of records) {
    const routeKey = record.section + '/' + record.slug;
    if (routeKeys.has(routeKey)) throw new Error('Duplicate content route: ' + routeKey);
    if (sourcePaths.has(record.sourcePath)) throw new Error('Duplicate content source: ' + record.sourcePath);
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(record.slug)) throw new Error('Invalid content slug: ' + record.slug);
    routeKeys.add(routeKey);
    sourcePaths.add(record.sourcePath);
  }
}
