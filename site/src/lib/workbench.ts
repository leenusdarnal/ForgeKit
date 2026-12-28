export interface ProjectBriefInput {
  name: string;
  problem: string;
  users: string;
  outcome: string;
  constraints: string;
  stack: string;
}

export interface PlannedTask {
  id: string;
  title: string;
  dependencies: string[];
}

export interface PlanResult {
  tasks: PlannedTask[];
  ordered: PlannedTask[];
  errors: string[];
}

const cleanLines = (value: string): string[] =>
  value.split(/\r?\n/).map((line) => line.trim()).filter(Boolean);

export function buildProjectBrief(input: ProjectBriefInput): string {
  return [
    '# Project brief', '',
    '## Project', input.name.trim() || 'Untitled project', '',
    '## Problem', input.problem.trim() || 'TBD — describe the problem to solve.', '',
    '## Intended users', input.users.trim() || 'TBD — identify the primary users and affected roles.', '',
    '## Desired outcome', input.outcome.trim() || 'TBD — define an observable user or operational outcome.', '',
    '## Constraints', input.constraints.trim() || 'TBD — record security, privacy, budget, compatibility and operational constraints.', '',
    '## Preferred stack (optional)', input.stack.trim() || 'Not selected. Choose only after checking project requirements and constraints.', '',
    '## Open questions',
    '- What evidence confirms the problem and its impact?',
    '- How will success be measured?',
    '- Which assumptions need validation?', '',
    '## Approval', '- Status: Draft', '- Owner: TBD', ''
  ].join('\n');
}

export function parseRequirements(source: string): string[] {
  return cleanLines(source)
    .map((line) => line.replace(/^(?:[-*]|\d+[.)])\s*/, '').trim())
    .filter(Boolean);
}

export function buildRequirementsSpec(source: string): string {
  const requirements = parseRequirements(source);
  if (!requirements.length) return '';
  return [
    '# Requirements and acceptance criteria', '',
    ...requirements.flatMap((requirement, index) => {
      const id = String(index + 1).padStart(2, '0');
      return [
        '## REQ-' + id + ' — ' + requirement, '',
        '- [ ] AC-' + id + ': Given the relevant user context, when this requirement is implemented, then the stated behavior is observable and testable.',
        '- Verification: define a focused test and retain its result as evidence.', ''
      ];
    })
  ].join('\n');
}

export function parseImplementationPlan(source: string): PlanResult {
  const errors: string[] = [];
  const tasks: PlannedTask[] = cleanLines(source).map((line, index) => {
    const parts = line.split('|').map((part) => part.trim());
    const hasId = /^TASK-\d+$/i.test(parts[0]);
    const id = hasId ? parts[0].toUpperCase() : 'TASK-' + String(index + 1).padStart(2, '0');
    const title = hasId ? (parts[1] ?? '') : parts[0];
    const dependencies = (parts[2] ?? '').split(',').map((item) => item.trim().toUpperCase()).filter(Boolean);
    if (!title) errors.push(id + ' has no task title.');
    return { id, title, dependencies };
  });
  const ids = new Set<string>();
  for (const task of tasks) {
    if (ids.has(task.id)) errors.push('Duplicate task ID: ' + task.id);
    ids.add(task.id);
  }
  for (const task of tasks) {
    for (const dependency of task.dependencies) {
      if (!ids.has(dependency)) errors.push(task.id + ' depends on unknown task ' + dependency + '.');
      if (dependency === task.id) errors.push(task.id + ' cannot depend on itself.');
    }
  }
  if (errors.length) return { tasks, ordered: [], errors };
  const remaining = new Map(tasks.map((task) => [task.id, new Set(task.dependencies)]));
  const ordered: PlannedTask[] = [];
  while (remaining.size) {
    const ready = tasks.filter((task) => remaining.has(task.id) && remaining.get(task.id)?.size === 0);
    if (!ready.length) {
      errors.push('Dependency cycle detected. Remove the circular dependency before using this plan.');
      break;
    }
    for (const task of ready) {
      ordered.push(task);
      remaining.delete(task.id);
      for (const dependencies of remaining.values()) dependencies.delete(task.id);
    }
  }
  return { tasks, ordered: errors.length ? [] : ordered, errors };
}

export function buildImplementationPlan(source: string): string {
  const result = parseImplementationPlan(source);
  if (result.errors.length) return '# Implementation plan — needs correction\n\n' + result.errors.map((error) => '- ' + error).join('\n');
  return [
    '# Dependency-aware implementation plan', '',
    'Execute tasks in this order. A task appears only after its prerequisites.', '',
    ...result.ordered.map((task, index) =>
      String(index + 1) + '. **' + task.id + ' — ' + task.title + '**' +
      (task.dependencies.length ? ' (depends on ' + task.dependencies.join(', ') + ')' : ' (no prerequisites)')
    ), '',
    '## Completion rule',
    'Mark a task complete only after its acceptance criteria pass and verification evidence is recorded.', ''
  ].join('\n');
}

export function buildAgentTask(input: ProjectBriefInput, requirements: string, plan: string): string {
  return [
    '# Task for an AI coding agent', '',
    'Work as a careful engineering partner. Inspect before changing files and preserve existing project decisions.', '',
    '## Project context',
    '- Project: ' + (input.name.trim() || 'TBD'),
    '- Problem: ' + (input.problem.trim() || 'TBD'),
    '- Users: ' + (input.users.trim() || 'TBD'),
    '- Desired outcome: ' + (input.outcome.trim() || 'TBD'),
    '- Constraints: ' + (input.constraints.trim() || 'TBD'),
    '- Stack: ' + (input.stack.trim() || 'Use the existing project stack; do not introduce a new one without justification.'), '',
    '## Requirements', requirements.trim() || 'Derive requirements from the approved brief. Do not invent scope.', '',
    '## Implementation plan', plan.trim() || 'Inspect the repository and propose the smallest verifiable implementation slices.', '',
    '## Required workflow',
    '1. Inspect repository instructions, working tree, architecture, dependencies, tests and CI.',
    '2. Separate confirmed facts, assumptions and unknowns.',
    '3. Propose a small plan with acceptance criteria before implementation.',
    '4. Implement incrementally and avoid unrelated refactoring.',
    '5. Run targeted tests, broader checks and a production build where applicable.',
    '6. Review the complete diff for regressions, security and accessibility.',
    '7. Report exact commands, results, limitations and remaining risks.', '',
    'Do not claim completion without verification evidence. Ask only when a decision blocks safe or correct progress.', ''
  ].join('\n');
}

export function buildArchitectureSvg(components: string[]): string {
  const nodes = components.map((name) => name.trim()).filter(Boolean).slice(0, 8);
  const width = 720, nodeWidth = 420, nodeHeight = 58, gap = 42;
  const height = Math.max(150, nodes.length * (nodeHeight + gap) + 24);
  const startX = (width - nodeWidth) / 2;
  const safe = (value: string) => value.replace(/[&<>"']/g, (char) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&apos;'
  })[char] ?? char);
  const shapes = nodes.map((name, index) => {
    const y = 12 + index * (nodeHeight + gap);
    const node = '<rect x="' + startX + '" y="' + y + '" width="' + nodeWidth + '" height="' + nodeHeight + '" rx="10" fill="#eaf2ff" stroke="#174f9f" stroke-width="1.5"/>' +
      '<text x="' + width / 2 + '" y="' + (y + 35) + '" text-anchor="middle" fill="#173b68" font-family="system-ui,sans-serif" font-size="16" font-weight="600">' + safe(name) + '</text>';
    const connector = index < nodes.length - 1
      ? '<path d="M ' + width / 2 + ' ' + (y + nodeHeight) + ' V ' + (y + nodeHeight + gap - 8) + ' m -6 -7 l 6 7 l 6 -7" fill="none" stroke="#64748b" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>'
      : '';
    return node + connector;
  }).join('');
  return '<svg xmlns="http://www.w3.org/2000/svg" role="img" aria-labelledby="architecture-title architecture-desc" viewBox="0 0 ' + width + ' ' + height + '" width="' + width + '" height="' + height + '">' +
    '<title id="architecture-title">Editable project architecture flow</title><desc id="architecture-desc">A sequential architecture diagram generated from the component list provided by the user.</desc>' + shapes + '</svg>';
}
