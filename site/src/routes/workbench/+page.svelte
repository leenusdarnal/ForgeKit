<script lang="ts">
  import { resolve } from '$app/paths';
  import { onMount } from 'svelte';
  import { buildAdoptionPrompt, type AdoptionMode } from '../../lib/adoption';
  import {
    buildAgentTask,
    buildArchitectureSvg,
    buildImplementationPlan,
    buildProjectBrief,
    buildRequirementsSpec,
    createProjectBundle,
    parseArchitectureGraph,
    parseImplementationPlan,
    parseProjectBundle,
    parseRequirements,
    DEFAULT_ADOPTION_DRAFT,
    type ProjectBriefInput,
    type ReleaseGateState,
    type WorkbenchState
  } from '../../lib/workbench';

  const workbenchStorageKey = 'forgekit-workbench-draft';
  const defaultTaskLines = [
    'TASK-01 | Confirm the project outcome',
    'TASK-02 | Define requirements | TASK-01',
    'TASK-03 | Design the solution | TASK-02',
    'TASK-04 | Implement the first slice | TASK-03',
    'TASK-05 | Verify acceptance criteria | TASK-04'
  ].join('\n');
  const defaultArchitectureComponents = [
    'web | Browser interface',
    'api | Application service',
    'data | Data store'
  ].join('\n');
  const defaultArchitectureRelationships = [
    'web -> api | Sends requests',
    'api -> data | Reads and writes'
  ].join('\n');

  const starterPresets = {
    'web-app': {
      projectName: 'Web application starter',
      problem: 'Users need a clear browser-based way to complete a focused task.',
      users: 'End users and the people who maintain the application.',
      outcome: 'Users can complete the primary task with clear feedback and accessible controls.',
      constraints: 'Preserve user data, validate inputs, support keyboard use and avoid unnecessary services.',
      requirements: [
        'REQ-01 | Complete the primary user task | Given valid input, when the user submits it, then the expected result is shown | TASK-04',
        'REQ-02 | Support keyboard operation | Given keyboard-only input, when the user follows the main flow, then every action is reachable and understandable | TASK-05'
      ].join('\n'),
      taskLines: [
        'TASK-01 | Confirm users and the intended outcome',
        'TASK-02 | Define requirements and acceptance criteria | TASK-01',
        'TASK-03 | Design the main interaction and data flow | TASK-02',
        'TASK-04 | Implement the first end-to-end user journey | TASK-03',
        'TASK-05 | Verify accessibility, errors and regressions | TASK-04'
      ].join('\n'),
      components: 'browser | Browser interface\nservice | Application service\ndata | Data store',
      relationships: 'browser -> service | Sends user requests\nservice -> data | Reads and writes application data'
    },
    'api-service': {
      projectName: 'API service starter',
      problem: 'Integrators need a dependable interface for exchanging validated data.',
      users: 'API consumers, service maintainers and operators.',
      outcome: 'Clients can make documented requests and receive consistent, validated responses.',
      constraints: 'Validate untrusted input, protect credentials, define error behavior and avoid logging sensitive data.',
      requirements: [
        'REQ-01 | Validate incoming requests | Given malformed input, when a request is submitted, then it is rejected with a documented error | TASK-04',
        'REQ-02 | Return predictable responses | Given a valid request, when processing succeeds or fails, then the response follows the documented contract | TASK-05'
      ].join('\n'),
      taskLines: [
        'TASK-01 | Define consumers and API boundaries',
        'TASK-02 | Specify request, response and error contracts | TASK-01',
        'TASK-03 | Design validation and data ownership | TASK-02',
        'TASK-04 | Implement a minimal endpoint and validation | TASK-03',
        'TASK-05 | Add contract, failure-path and security tests | TASK-04'
      ].join('\n'),
      components: 'client | API consumer\napi | HTTP interface\nservice | Application logic\ndata | Data store',
      relationships: 'client -> api | Sends requests\napi -> service | Validates and routes\nservice -> data | Reads and writes data'
    },
    'documentation-site': {
      projectName: 'Documentation site starter',
      problem: 'Users and contributors need a reliable place to understand and use a project.',
      users: 'Project users, contributors and maintainers.',
      outcome: 'People can find accurate guidance, navigate key tasks and understand limitations.',
      constraints: 'Keep content accessible, searchable, version-aware and maintainable without unnecessary infrastructure.',
      requirements: [
        'REQ-01 | Find task guidance | Given a user goal, when the user searches or browses, then relevant guidance is discoverable | TASK-04',
        'REQ-02 | Navigate on small screens | Given a narrow viewport, when a user opens the site, then navigation and content remain usable | TASK-05'
      ].join('\n'),
      taskLines: [
        'TASK-01 | Identify user tasks and content owners',
        'TASK-02 | Define the information architecture | TASK-01',
        'TASK-03 | Establish reusable content and navigation patterns | TASK-02',
        'TASK-04 | Publish the first task-focused content slice | TASK-03',
        'TASK-05 | Verify links, keyboard access and responsive layouts | TASK-04'
      ].join('\n'),
      components: 'content | Source documentation\nsite | Published website\nhost | Static hosting',
      relationships: 'content -> site | Builds published pages\nsite -> host | Publishes the site'
    }
  } as const;
  type WorkbenchPreset = keyof typeof starterPresets;

  let projectName = $state('');
  let problem = $state('');
  let users = $state('');
  let outcome = $state('');
  let constraints = $state('');
  let stack = $state('');
  let requirements = $state('');
  let taskLines = $state(defaultTaskLines);
  let architectureComponents = $state(defaultArchitectureComponents);
  let architectureRelationships = $state(defaultArchitectureRelationships);
  let adoptionMode = $state<AdoptionMode>('existing');
  let adoptionProjectName = $state('');
  let adoptionStack = $state('');
  let adoptionContext = $state('');
  let adoptionConstraints = $state('');
  let adoptionAgent = $state('');
  let copied = $state('');
  let bundleMessage = $state('');
  let bundleInput: HTMLInputElement;
  let presetSelection = $state<WorkbenchPreset>('web-app');
  let draftReady = $state(false);
  let draftSaveStatus = $state('Checking for a saved draft…');
  let draftSaveBlocked = false;
  let skipNextDraftSave = false;

  let gates = $state([
    { label: 'Scope and non-goals are agreed', detail: 'The intended outcome and exclusions are explicit.', checked: false, evidence: '' },
    { label: 'Requirements have testable acceptance criteria', detail: 'Each important behavior can be verified.', checked: false, evidence: '' },
    { label: 'Security and privacy have been reviewed', detail: 'Trust boundaries, data handling and permissions are understood.', checked: false, evidence: '' },
    { label: 'Dependencies and licenses have been checked', detail: 'Versions, advisories, compatibility and license obligations are reviewed.', checked: false, evidence: '' },
    { label: 'Automated tests pass', detail: 'Relevant unit, integration and regression checks pass.', checked: false, evidence: '' },
    { label: 'Accessibility and responsive behavior are verified', detail: 'Keyboard, focus, contrast and narrow layouts are checked.', checked: false, evidence: '' },
    { label: 'Production build and deployment checks pass', detail: 'The release artifact is traceable to the intended source commit.', checked: false, evidence: '' },
    { label: 'Recovery and ownership are documented', detail: 'Recovery, known limitations and operational ownership are clear.', checked: false, evidence: '' }
  ]);

  const briefInput = $derived<ProjectBriefInput>({
    name: projectName, problem, users, outcome, constraints, stack
  });
  const briefOutput = $derived(buildProjectBrief(briefInput));
  const planResult = $derived(parseImplementationPlan(taskLines));
  const knownTaskIds = $derived(planResult.tasks.map((task) => task.id));
  const requirementResult = $derived(parseRequirements(requirements, knownTaskIds));
  const requirementsOutput = $derived(buildRequirementsSpec(requirements, knownTaskIds));
  const planOutput = $derived(buildImplementationPlan(taskLines));
  const architectureResult = $derived(parseArchitectureGraph(architectureComponents, architectureRelationships));
  const architectureSvg = $derived(buildArchitectureSvg(architectureComponents, architectureRelationships));
  const agentOutput = $derived(buildAgentTask(briefInput, requirementsOutput, planOutput));
  const adoptionOutput = $derived(buildAdoptionPrompt({ mode: adoptionMode, projectName: adoptionProjectName, stack: adoptionStack, context: adoptionContext, constraints: adoptionConstraints, agent: adoptionAgent }));
  const checkedCount = $derived(gates.filter((gate) => gate.checked).length);
  const evidenceCount = $derived(gates.filter((gate) => gate.checked && gate.evidence.trim()).length);
  const qualityOutput = $derived([
    '# Release readiness checklist', '',
    'Evidence references recorded: ' + evidenceCount + ' of ' + gates.length + '.',
    'Evidence is self-reported and is not automatically opened or validated.', '',
    ...gates.map((gate) => {
      const verified = gate.checked && gate.evidence.trim();
      const state = verified ? '[x] ' : '[ ] ';
      const note = gate.checked && !gate.evidence.trim() ? ' — marked complete, but evidence is missing' : '';
      return state + gate.label + note + '\n  ' + gate.detail + '\n  Evidence: ' + (gate.evidence.trim() || 'To be added');
    }), '',
    evidenceCount === gates.length
      ? 'All checklist items have evidence references recorded. Obtain the required owner approval before release.'
      : 'Do not claim release readiness until every applicable check has evidence and the owner has approved the release.',
    ''
  ].join('\n'));

  async function copyOutput(value: string, label: string) {
    try {
      await navigator.clipboard.writeText(value);
      copied = label + ' copied';
    } catch {
      copied = 'Clipboard unavailable. Use Download instead.';
    }
  }

  function downloadOutput(value: string, filename: string, type = 'text/markdown') {
    const blob = new Blob([value], { type: type + ';charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = filename;
    anchor.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    copied = filename + ' downloaded';
  }

  function currentProjectState(): WorkbenchState {
    return {
      brief: briefInput,
      requirements,
      taskLines,
      architectureComponents,
      architectureRelationships,
      gates: gates.map((gate): ReleaseGateState => ({
        checked: gate.checked,
        evidence: gate.evidence
      })),
      adoption: {
        mode: adoptionMode,
        projectName: adoptionProjectName,
        stack: adoptionStack,
        context: adoptionContext,
        constraints: adoptionConstraints,
        agent: adoptionAgent
      }
    };
  }

  function restoreProjectState(data: WorkbenchState) {
    projectName = data.brief.name;
    problem = data.brief.problem;
    users = data.brief.users;
    outcome = data.brief.outcome;
    constraints = data.brief.constraints;
    stack = data.brief.stack;
    requirements = data.requirements;
    taskLines = data.taskLines;
    architectureComponents = data.architectureComponents;
    architectureRelationships = data.architectureRelationships;
    gates = gates.map((gate, index) => ({
      ...gate,
      checked: data.gates[index].checked,
      evidence: data.gates[index].evidence
    }));
    const adoption = data.adoption ?? DEFAULT_ADOPTION_DRAFT;
    adoptionMode = adoption.mode;
    adoptionProjectName = adoption.projectName;
    adoptionStack = adoption.stack;
    adoptionContext = adoption.context;
    adoptionConstraints = adoption.constraints;
    adoptionAgent = adoption.agent;
  }

  function hasDraftContent() {
    return [
      projectName, problem, users, outcome, constraints, stack, requirements,
      adoptionProjectName, adoptionStack, adoptionContext, adoptionConstraints, adoptionAgent
    ].some((value) => value.trim().length > 0) ||
      adoptionMode !== 'existing' ||
      taskLines !== defaultTaskLines ||
      architectureComponents !== defaultArchitectureComponents ||
      architectureRelationships !== defaultArchitectureRelationships ||
      gates.some((gate) => gate.checked || gate.evidence.trim().length > 0);
  }

  function applyPreset() {
    if (hasDraftContent() && !window.confirm('Replace the current Workbench draft with this starter preset?')) return;
    const preset = starterPresets[presetSelection];
    projectName = preset.projectName;
    problem = preset.problem;
    users = preset.users;
    outcome = preset.outcome;
    constraints = preset.constraints;
    stack = '';
    requirements = preset.requirements;
    taskLines = preset.taskLines;
    architectureComponents = preset.components;
    architectureRelationships = preset.relationships;
    gates = gates.map((gate) => ({ ...gate, checked: false, evidence: '' }));
    copied = '';
    bundleMessage = 'Starter preset loaded. Review and adapt it before using the generated artifacts.';
  }

  function clearDraft() {
    if (!window.confirm('Clear the saved Workbench draft and reset every field? This cannot be undone.')) return;
    try {
      localStorage.removeItem(workbenchStorageKey);
      draftSaveBlocked = false;
      skipNextDraftSave = true;
      projectName = '';
      problem = '';
      users = '';
      outcome = '';
      constraints = '';
      stack = '';
      requirements = '';
      taskLines = defaultTaskLines;
      architectureComponents = defaultArchitectureComponents;
      architectureRelationships = defaultArchitectureRelationships;
      gates = gates.map((gate) => ({ ...gate, checked: false, evidence: '' }));
      adoptionMode = DEFAULT_ADOPTION_DRAFT.mode;
      adoptionProjectName = '';
      adoptionStack = '';
      adoptionContext = '';
      adoptionConstraints = '';
      adoptionAgent = '';
      presetSelection = 'web-app';
      copied = '';
      bundleMessage = '';
      draftSaveStatus = 'Saved draft cleared from this browser.';
    } catch {
      draftSaveStatus = 'The saved draft could not be cleared because browser storage is unavailable.';
    }
  }

  onMount(() => {
    try {
      const saved = localStorage.getItem(workbenchStorageKey);
      if (saved) {
        const parsed = parseProjectBundle(JSON.parse(saved) as unknown);
        if (parsed.ok) {
          restoreProjectState(parsed.data);
          draftSaveStatus = 'Restored the saved draft from this browser.';
        } else {
          draftSaveBlocked = true;
          draftSaveStatus = parsed.error + ' Export or clear the saved draft before continuing.';
        }
      } else {
        draftSaveStatus = 'No saved draft yet.';
      }
    } catch {
      draftSaveBlocked = true;
      draftSaveStatus = 'The saved draft could not be read. Export or clear it before continuing.';
    }
    draftReady = true;
  });

  $effect(() => {
    if (!draftReady || draftSaveBlocked) return;
    if (skipNextDraftSave) {
      skipNextDraftSave = false;
      return;
    }
    if (!hasDraftContent()) return;

    const serialized = createProjectBundle(currentProjectState());
    draftSaveStatus = 'Saving draft…';
    const timeout = window.setTimeout(() => {
      try {
        localStorage.setItem(workbenchStorageKey, serialized);
        draftSaveStatus = 'Saved in this browser.';
      } catch {
        draftSaveStatus = 'Local auto-save is unavailable. Download a project file to keep this draft.';
      }
    }, 450);
    return () => window.clearTimeout(timeout);
  });

  function exportProject() {
    downloadOutput(createProjectBundle(currentProjectState()), 'forgekit-project.json', 'application/json');
    bundleMessage = 'Project file downloaded. Keep it somewhere safe to reopen this draft later.';
  }

  function openProjectFile() {
    bundleInput?.click();
  }

  async function importProjectFile(event: Event) {
    const input = event.currentTarget as HTMLInputElement;
    const file = input.files?.[0];
    if (!file) return;
    if (file.size > 1_000_000) {
      bundleMessage = 'This file is larger than 1 MB. No changes were imported.';
      input.value = '';
      return;
    }
    try {
      const parsed = parseProjectBundle(JSON.parse(await file.text()) as unknown);
      if (!parsed.ok) {
        bundleMessage = parsed.error + ' Your current draft was left unchanged.';
        input.value = '';
        return;
      }
      restoreProjectState(parsed.data);
      bundleMessage = 'Project draft imported. Review the generated outputs before using them.';
      copied = '';
    } catch {
      bundleMessage = 'The selected file is not valid project JSON. Your current draft was left unchanged.';
    }
    input.value = '';
  }
</script>

<svelte:head>
  <title>Engineering Workbench · ForgeKit</title>
  <meta name="description" content="Create a project brief, traceable requirements, a component relationship diagram, dependency-aware work waves, an agent task and an evidence-backed release checklist. Runs in your browser." />
  <link rel="canonical" href="https://leenusdarnal.github.io/ForgeKit/workbench/" />
</svelte:head>

<main class="mx-auto w-full max-w-6xl px-6 pb-24 pt-10 sm:px-10 sm:pt-14">
  <header class="max-w-3xl">
    <a href={resolve('/')} class="text-sm font-semibold text-brand transition-colors hover:text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand">← ForgeKit home</a>
    <p class="mt-8 text-xs font-bold uppercase tracking-[0.18em] text-brand">ForgeKit tools</p>
    <h1 class="mt-3 text-4xl font-semibold tracking-tight text-ink sm:text-5xl">Engineering Workbench</h1>
    <p class="mt-5 text-base leading-7 text-muted sm:text-lg">Turn an idea into reusable engineering artifacts. Create a brief, trace requirements to work, map component relationships, plan parallel tasks, prepare an agent and record release evidence.</p>
    <p class="mt-4 text-sm leading-6 text-muted">Your Workbench draft auto-saves in this browser and stays on this device. It is not synced or uploaded. Do not store passwords, API keys or sensitive personal data here.</p>
    <div class="mt-6 flex flex-wrap gap-2" role="group" aria-label="Project file actions">
      <button type="button" class="file-action file-action-primary" onclick={exportProject}>Download project file</button>
      <button type="button" class="file-action" onclick={openProjectFile}>Import project file</button>
      <button type="button" class="file-action file-action-danger" onclick={clearDraft}>Clear draft</button>
      <input bind:this={bundleInput} class="sr-only" type="file" accept=".json,application/json" aria-label="Choose a ForgeKit project file" onchange={importProjectFile} />
    </div>
    <div class="draft-status-row">
      <p class="draft-save-status" role="status" aria-live="polite" aria-atomic="true">{draftSaveStatus}</p>
      <p class="text-xs text-muted" role="status" aria-live="polite">{bundleMessage}</p>
    </div>
    <div class="workbench-presets" role="group" aria-label="Starter presets">
      <label for="workbench-preset">Start from a preset</label>
      <select id="workbench-preset" bind:value={presetSelection}>
        <option value="web-app">Web application</option>
        <option value="api-service">API service</option>
        <option value="documentation-site">Documentation site</option>
      </select>
      <button type="button" class="file-action" onclick={applyPreset}>Apply preset</button>
    </div>
  </header>

  <nav aria-label="Workbench tools" class="workbench-nav-shell mt-7 flex gap-2 border-y border-line py-3 text-sm">
    <a class="workbench-nav" href="#project-brief">01 Brief</a>
    <a class="workbench-nav" href="#requirements">02 Requirements</a>
    <a class="workbench-nav" href="#architecture">03 Architecture</a>
    <a class="workbench-nav" href="#implementation-plan">04 Plan</a>
    <a class="workbench-nav" href="#agent-task">05 Agent task</a>
    <a class="workbench-nav" href="#adopt-forgekit">06 Adopt ForgeKit</a>
    <a class="workbench-nav" href="#release-readiness">07 Release checks</a>
  </nav>

  <section id="project-brief" class="workbench-section" aria-labelledby="brief-heading">
    <div class="workbench-heading">
      <p class="workbench-kicker">01 / Understand</p>
      <h2 id="brief-heading">Project brief generator</h2>
      <p>Describe the problem and desired outcome before choosing a solution. Missing details stay visibly marked as to be defined in the draft.</p>
    </div>
    <div class="workbench-grid">
      <div class="workbench-fields">
        <label>Project name<input bind:value={projectName} maxlength="160" placeholder="e.g. Field Notes" /></label>
        <label>Problem to solve<textarea bind:value={problem} rows="3" maxlength="4000" placeholder="What is difficult today? Describe the problem, not the feature you want."></textarea></label>
        <label>Intended users<textarea bind:value={users} rows="2" maxlength="2000" placeholder="Who experiences this problem?"></textarea></label>
        <label>Desired outcome<textarea bind:value={outcome} rows="2" maxlength="2000" placeholder="What should users be able to do better?"></textarea></label>
        <label>Constraints<textarea bind:value={constraints} rows="2" maxlength="3000" placeholder="Security, privacy, budget, timeline, compatibility, operations…"></textarea></label>
        <label>Preferred stack (optional)<input bind:value={stack} maxlength="500" placeholder="Leave blank if not decided" /></label>
      </div>
      <div class="workbench-output">
        <div class="workbench-output-head"><h3>Generated project brief</h3><span>Markdown draft</span></div>
        <!-- svelte-ignore a11y_no_noninteractive_tabindex -->
        <pre tabindex="0" role="region" aria-label="Generated project brief; scroll to inspect the full draft">{briefOutput}</pre>
        <div class="workbench-actions">
          <button type="button" onclick={() => copyOutput(briefOutput, 'Project brief')}>Copy brief</button>
          <button type="button" class="secondary" onclick={() => downloadOutput(briefOutput, 'project-brief.md')}>Download .md</button>
        </div>
      </div>
    </div>
  </section>

  <section id="requirements" class="workbench-section" aria-labelledby="requirements-heading">
    <div class="workbench-heading">
      <p class="workbench-kicker">02 / Specify</p>
      <h2 id="requirements-heading">Requirements and acceptance criteria</h2>
      <p>Enter one requirement per line. Use <code>REQ-01 | Requirement | Acceptance criterion | TASK-01,TASK-02</code>. You may omit the requirement ID; ForgeKit assigns one. Auto-assigned IDs are sequential and may change when lines are inserted, removed or reordered. Use explicit IDs to preserve references.</p>
    </div>
    <div class="workbench-grid">
      <label class="workbench-field">Requirement definitions<textarea bind:value={requirements} rows="9" maxlength="12000" placeholder="REQ-01 | Users can search | Given a query, when submitted, then matching results appear | TASK-01&#10;REQ-02 | Users can export | The export contains all selected records | TASK-02"></textarea></label>
      <div class="workbench-output">
        <div class="workbench-output-head"><h3>Requirement traceability</h3><span>{requirementResult.records.length} requirements</span></div>
        {#if requirementResult.errors.length}
          <div class="workbench-errors" role="alert"><strong>Fix these issues before exporting:</strong><ul>{#each requirementResult.errors as error}<li>{error}</li>{/each}</ul></div>
        {/if}
        {#if requirementResult.warnings.length}
          <div class="workbench-warnings"><strong>Review these drafts:</strong><ul>{#each requirementResult.warnings as warning}<li>{warning}</li>{/each}</ul></div>
        {/if}
        {#if requirementsOutput}
          <pre tabindex="0" role="region" aria-label="Generated requirements specification; scroll to inspect the full draft">{requirementsOutput}</pre>
        {:else}
          <p class="workbench-empty">Add requirements to generate a traceable draft.</p>
        {/if}
        <div class="workbench-actions">
          <button type="button" disabled={!requirementsOutput || !!requirementResult.errors.length} onclick={() => copyOutput(requirementsOutput, 'Requirements')}>Copy specification</button>
          <button type="button" class="secondary" disabled={!requirementsOutput || !!requirementResult.errors.length} onclick={() => downloadOutput(requirementsOutput, 'requirements.md')}>Download .md</button>
        </div>
      </div>
    </div>
  </section>

  <section id="architecture" class="workbench-section" aria-labelledby="architecture-heading">
    <div class="workbench-heading">
      <p class="workbench-kicker">03 / Design</p>
      <h2 id="architecture-heading">Component relationship visualizer</h2>
      <p>Define components and the directed relationships between them. The diagram is generated only from the links you enter; ForgeKit does not infer your architecture.</p>
    </div>
    <div class="workbench-grid">
      <div class="workbench-fields">
        <label>Components — use <code>id | label</code> (up to 8)<textarea bind:value={architectureComponents} rows="6" maxlength="4000" placeholder="web | Browser interface&#10;api | Application service&#10;data | Data store"></textarea></label>
        <label>Relationships — use <code>source -&gt; target | description</code><textarea bind:value={architectureRelationships} rows="5" maxlength="4000" placeholder="web -> api | Sends requests&#10;api -> data | Reads and writes"></textarea></label>
        <p class="text-xs leading-5 text-muted">This flow view accepts directed, acyclic relationships. Feedback loops and cycles need a separate diagram.</p>
      </div>
      <div class="workbench-output">
        <div class="workbench-output-head"><h3>Component flow</h3><span>{architectureResult.nodes.length} components · {architectureResult.edges.length} links</span></div>
        {#if architectureResult.errors.length}
          <div class="workbench-errors" role="alert"><strong>Fix the diagram input:</strong><ul>{#each architectureResult.errors as error}<li>{error}</li>{/each}</ul></div>
        {:else if architectureResult.nodes.length}
          <div class="architecture-preview">{@html architectureSvg}</div>
          <div class="architecture-source">
            <h4>Relationships</h4>
            {#if architectureResult.edges.length}
              <ul>{#each architectureResult.edges as edge}<li><strong>{edge.from}</strong> → <strong>{edge.to}</strong>{#if edge.label}: {edge.label}{/if}</li>{/each}</ul>
            {:else}
              <p>No relationships defined yet.</p>
            {/if}
          </div>
        {:else}
          <p class="workbench-empty">Add components and relationships to draw the architecture flow.</p>
        {/if}
        <div class="workbench-actions">
          <button type="button" disabled={!architectureSvg || !!architectureResult.errors.length} onclick={() => downloadOutput(architectureSvg, 'architecture.svg', 'image/svg+xml')}>Download SVG</button>
          <button type="button" class="secondary" disabled={!architectureSvg || !!architectureResult.errors.length} onclick={() => copyOutput(architectureSvg, 'Architecture SVG')}>Copy SVG source</button>
        </div>
      </div>
    </div>
  </section>

  <section id="implementation-plan" class="workbench-section" aria-labelledby="plan-heading">
    <div class="workbench-heading">
      <p class="workbench-kicker">04 / Plan</p>
      <h2 id="plan-heading">Dependency-aware implementation planner</h2>
      <p>Use <code>TASK-01 | Task title | TASK-02,TASK-03</code>. The last field lists prerequisites. Tasks in the same wave have no dependency on one another, so they can be considered in parallel. No dates or durations are invented.</p>
    </div>
    <div class="workbench-grid">
      <label class="workbench-field">Task definitions<textarea bind:value={taskLines} rows="9" maxlength="12000" spellcheck="false"></textarea></label>
      <div class="workbench-output">
        <div class="workbench-output-head"><h3>Work waves</h3><span>{planResult.waves.length} waves · {planResult.ordered.length} tasks</span></div>
        {#if planResult.errors.length}
          <div class="workbench-errors" role="alert"><strong>Fix these dependency issues:</strong><ul>{#each planResult.errors as error}<li>{error}</li>{/each}</ul></div>
        {:else if planResult.waves.length}
          <ol class="plan-waves">
            {#each planResult.waves as wave, index}
              <li>
                <h4>Wave {index + 1} <span>{wave.length} {wave.length === 1 ? 'task' : 'tasks'} ready</span></h4>
                <ul>{#each wave as task}<li><strong>{task.id}</strong><span>{task.title}</span><small>{task.dependencies.length ? 'After ' + task.dependencies.join(', ') : 'No prerequisites'}</small></li>{/each}</ul>
              </li>
            {/each}
          </ol>
        {:else}
          <p class="workbench-empty">Add tasks to generate a dependency-aware plan.</p>
        {/if}
        <div class="workbench-actions">
          <button type="button" disabled={!planResult.tasks.length || !!planResult.errors.length} onclick={() => copyOutput(planOutput, 'Implementation plan')}>Copy plan</button>
          <button type="button" class="secondary" disabled={!planResult.tasks.length || !!planResult.errors.length} onclick={() => downloadOutput(planOutput, 'implementation-plan.md')}>Download .md</button>
        </div>
      </div>
    </div>
  </section>

  <section id="agent-task" class="workbench-section" aria-labelledby="agent-heading">
    <div class="workbench-heading">
      <p class="workbench-kicker">05 / Delegate</p>
      <h2 id="agent-heading">Coding-agent task generator</h2>
      <p>Combine the current brief, requirements and ordered work waves into copy-ready instructions. It does not send data to an AI service.</p>
    </div>
    <div class="workbench-output">
      <div class="workbench-output-head"><h3>Agent instruction</h3><span>Markdown prompt</span></div>
      <pre tabindex="0" role="region" aria-label="Generated coding-agent task; scroll to inspect the full prompt">{agentOutput}</pre>
      <div class="workbench-actions">
        <button type="button" onclick={() => copyOutput(agentOutput, 'Agent task')}>Copy agent task</button>
        <button type="button" class="secondary" onclick={() => downloadOutput(agentOutput, 'agent-task.md')}>Download .md</button>
      </div>
    </div>
  </section>

  <section id="adopt-forgekit" class="workbench-section" aria-labelledby="adoption-heading">
    <div class="workbench-heading">
      <p class="workbench-kicker">06 / Adopt</p>
      <h2 id="adoption-heading">Adopt ForgeKit in a project</h2>
      <p>Generate a copy-ready instruction for an AI coding agent to adopt ForgeKit practices in a new or existing repository. The prompt is generated locally; no repository data is uploaded.</p>
    </div>
    <div class="adoption-mode" role="group" aria-label="Project type">
      <button type="button" class:active={adoptionMode === 'new'} aria-pressed={adoptionMode === 'new'} onclick={() => adoptionMode = 'new'}>New project</button>
      <button type="button" class:active={adoptionMode === 'existing'} aria-pressed={adoptionMode === 'existing'} onclick={() => adoptionMode = 'existing'}>Existing project</button>
    </div>
    <p class="adoption-mode-note">{adoptionMode === 'new' ? 'Build a lightweight foundation: define the outcome, establish project instructions, select relevant skills and prepare a bounded first delivery slice.' : 'Preserve the current project: inspect existing rules and architecture, identify genuine gaps and add only the ForgeKit practices that fit.'}</p>
    <div class="workbench-grid adoption-grid">
      <div class="workbench-fields">
        <label>Project name<input bind:value={adoptionProjectName} maxlength="160" placeholder="Project or repository name" /></label>
        <label>Current or intended technology stack<input bind:value={adoptionStack} maxlength="500" placeholder="e.g. SvelteKit, TypeScript; or undecided" /></label>
        <label>Project context<textarea bind:value={adoptionContext} rows="4" maxlength="4000" placeholder="What does the project do? What stage is it at? What should the agent know?"></textarea></label>
        <label>Constraints<textarea bind:value={adoptionConstraints} rows="3" maxlength="3000" placeholder="Budget, hosting, security, privacy, compatibility, deployment boundaries…"></textarea></label>
        <label>Preferred AI agent (optional)<input bind:value={adoptionAgent} maxlength="120" placeholder="e.g. Codex, Claude Code, GitHub Copilot" /></label>
      </div>
      <div class="workbench-output">
        <div class="workbench-output-head"><h3>ForgeKit adoption prompt</h3><span>{adoptionMode === 'new' ? 'New project' : 'Existing project'} · Markdown</span></div>
        <pre tabindex="0" role="region" aria-label="Generated ForgeKit adoption prompt; scroll to inspect the full prompt">{adoptionOutput}</pre>
        <div class="workbench-actions">
          <button type="button" onclick={() => copyOutput(adoptionOutput, 'ForgeKit adoption prompt')}>Copy adoption prompt</button>
          <button type="button" class="secondary" onclick={() => downloadOutput(adoptionOutput, 'forgekit-adoption-prompt.md')}>Download .md</button>
        </div>
      </div>
    </div>
    <p class="adoption-safety">The generated prompt instructs the agent to inspect first, preserve existing project value, avoid unnecessary changes and request approval before destructive actions, commits or deployment.</p>
  </section>

  <section id="release-readiness" class="workbench-section" aria-labelledby="release-heading">
    <div class="workbench-heading">
      <p class="workbench-kicker">07 / Verify</p>
      <h2 id="release-heading">Evidence-backed release checklist</h2>
      <p>Record a reference for each completed check. ForgeKit does not open or verify evidence links; this checklist is a self-assessment, not an automatic release approval.</p>
    </div>
    <div class="workbench-grid">
      <div class="gate-list">
        <div class="gate-summary"><strong>{evidenceCount} of {gates.length}</strong><span>checks with evidence recorded</span></div>
        {#each gates as gate, index}
          <div class="gate-item">
            <label class="gate-check">
              <input type="checkbox" bind:checked={gates[index].checked} />
              <span><strong>{gate.label}</strong><small>{gate.detail}</small></span>
            </label>
            <label class="gate-evidence">Evidence reference<input bind:value={gates[index].evidence} maxlength="2000" placeholder="CI run, test report, review note…" /></label>
            {#if gate.checked && !gate.evidence.trim()}<p class="gate-missing">Add an evidence reference before this check is counted.</p>{/if}
          </div>
        {/each}
        <p class="text-sm text-muted">{checkedCount > evidenceCount ? (checkedCount - evidenceCount) + ' marked complete without evidence. ' : ''}Evidence references are self-reported. Review them before approving a release.</p>
      </div>
      <div class="workbench-output">
        <div class="workbench-output-head"><h3>Release checklist</h3><span>Markdown</span></div>
        <pre tabindex="0" role="region" aria-label="Generated release checklist; scroll to inspect all evidence references">{qualityOutput}</pre>
        <div class="workbench-actions">
          <button type="button" onclick={() => copyOutput(qualityOutput, 'Release checklist')}>Copy checklist</button>
          <button type="button" class="secondary" onclick={() => downloadOutput(qualityOutput, 'release-checklist.md')}>Download .md</button>
        </div>
      </div>
    </div>
  </section>

  <p class="workbench-status" aria-live="polite">{copied}</p>
  <footer class="mt-16 border-t border-line pt-6 text-sm text-muted">
    <p>Generated artifacts are drafts, not approved engineering decisions. Validate them against the actual repository, users, security requirements and operating constraints.</p>
    <a class="mt-3 inline-flex font-semibold text-brand transition-colors hover:text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand" href={resolve('templates/')}>Browse the canonical ForgeKit templates ↗</a>
  </footer>
</main>

<style>
  .draft-status-row {
    display: flex;
    flex-wrap: wrap;
    align-items: baseline;
    justify-content: space-between;
    gap: .35rem 1rem;
    margin-top: .7rem;
  }
  .draft-save-status {
    min-height: 1.25rem;
    color: var(--color-brand);
    font-size: .78rem;
    font-weight: 650;
  }
  .adoption-mode {
    display: flex;
    flex-wrap: wrap;
    gap: .5rem;
    margin-bottom: .75rem;
  }
  .adoption-mode button {
    min-height: 44px;
    border: 1px solid var(--color-line);
    border-radius: 999px;
    background: var(--color-paper-raised);
    padding: .55rem 1rem;
    color: var(--color-muted);
    font-size: .875rem;
    font-weight: 650;
  }
  .adoption-mode button.active {
    border-color: var(--color-brand);
    background: var(--color-brand-soft);
    color: var(--color-brand);
  }
  .adoption-mode button:focus-visible {
    outline: 2px solid var(--color-brand);
    outline-offset: 3px;
  }
  .adoption-mode-note,
  .adoption-safety {
    margin: .5rem 0 1.25rem;
    color: var(--color-muted);
    font-size: .85rem;
    line-height: 1.6;
  }
  .adoption-grid {
    margin-top: 1rem;
  }
  .workbench-presets {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: .55rem;
    margin-top: 1rem;
    border: 1px solid var(--color-line);
    border-radius: .875rem;
    background: var(--color-paper-raised);
    padding: .75rem;
  }
  .workbench-presets label {
    margin-right: .25rem;
    color: var(--color-ink);
    font-size: .8rem;
    font-weight: 650;
  }
  .workbench-presets select {
    min-width: min(100%, 13rem);
    min-height: 2.75rem;
    border: 1px solid var(--color-line);
    border-radius: .55rem;
    background: var(--color-paper);
    color: var(--color-ink);
    padding: .55rem .75rem;
    font: inherit;
    font-size: .85rem;
  }
  .workbench-presets select:focus-visible {
    outline: 2px solid var(--color-brand);
    outline-offset: 2px;
  }
  .file-action-danger {
    border-color: #92400e;
    color: #92400e;
  }
  .file-action-danger:hover {
    background: color-mix(in oklab, #92400e 10%, var(--color-paper-raised));
  }
  .gate-missing {
    color: #92400e;
  }
  :global(html[data-theme="dark"]) .file-action-danger,
  :global(html[data-theme="dark"]) .gate-missing {
    border-color: #fdba74;
    color: #fdba74;
  }
  :global(html[data-theme="dark"]) .file-action-danger:hover {
    background: color-mix(in oklab, #fdba74 12%, var(--color-paper-raised));
  }
  .workbench-nav-shell {
    position: sticky;
    top: 4rem;
    z-index: 20;
    min-width: 0;
    overflow-x: auto;
    overscroll-behavior-inline: contain;
    scrollbar-width: thin;
    background: color-mix(in oklab, var(--color-paper) 94%, transparent);
    backdrop-filter: blur(12px);
    -webkit-overflow-scrolling: touch;
  }
  .workbench-nav {
    display: inline-flex;
    min-height: 44px;
    flex: 0 0 auto;
    align-items: center;
    border: 1px solid var(--color-line);
    border-radius: 999px;
    padding: .45rem .8rem;
    color: var(--color-muted);
    font-weight: 600;
    white-space: nowrap;
    transition: color .15s, border-color .15s, background-color .15s;
  }
  .workbench-nav:hover {
    border-color: var(--color-brand);
    background: var(--color-brand-soft);
    color: var(--color-brand);
  }
  .workbench-nav:focus-visible,
  .workbench-actions button:focus-visible,
  .file-action:focus-visible {
    outline: 2px solid var(--color-brand);
    outline-offset: 3px;
  }
  .workbench-section {
    margin-top: 3.75rem;
    border-top: 1px solid var(--color-line);
    padding-top: 2.1rem;
    scroll-margin-top: 8rem;
  }
  .workbench-heading {
    max-width: 48rem;
    margin-bottom: 1.5rem;
  }
  .workbench-heading h2 {
    margin-top: .5rem;
    color: var(--color-ink);
    font-size: clamp(1.5rem, 3vw, 2rem);
    font-weight: 650;
    letter-spacing: -.025em;
    line-height: 1.2;
  }
  .workbench-heading p:not(.workbench-kicker) {
    margin-top: .65rem;
    color: var(--color-muted);
    font-size: .925rem;
    line-height: 1.65;
  }
  .workbench-kicker {
    color: var(--color-brand);
    font-size: .7rem;
    font-weight: 750;
    letter-spacing: .16em;
    text-transform: uppercase;
  }
  .workbench-grid {
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
    gap: 1.25rem;
    align-items: start;
  }
  .workbench-fields,
  .workbench-field {
    display: grid;
    gap: 1rem;
    min-width: 0;
  }
  .workbench-fields label,
  .workbench-field {
    color: var(--color-ink);
    font-size: .875rem;
    font-weight: 600;
    line-height: 1.45;
  }
  .workbench-fields input,
  .workbench-fields textarea,
  .workbench-field textarea,
  .gate-evidence input {
    display: block;
    box-sizing: border-box;
    width: 100%;
    min-height: 2.75rem;
    margin-top: .4rem;
    border: 1px solid var(--color-line);
    border-radius: .65rem;
    background: var(--color-paper-raised);
    color: var(--color-ink);
    padding: .7rem .8rem;
    font: inherit;
    font-size: 1rem;
    font-weight: 400;
    line-height: 1.5;
    transition: border-color .15s, box-shadow .15s;
  }
  .workbench-fields textarea,
  .workbench-field textarea {
    resize: vertical;
  }
  .workbench-fields input:focus-visible,
  .workbench-fields textarea:focus-visible,
  .workbench-field textarea:focus-visible,
  .gate-item input:focus-visible,
  .gate-evidence input:focus-visible {
    outline: 2px solid var(--color-brand);
    outline-offset: 2px;
  }
  .workbench-output {
    min-width: 0;
    overflow: hidden;
    border: 1px solid var(--color-line);
    border-radius: .875rem;
    background: var(--color-paper-raised);
    padding: 1rem;
  }
  .workbench-output pre:focus-visible,
  .architecture-preview:focus-visible {
    outline: 2px solid var(--color-brand);
    outline-offset: 3px;
  }
  .workbench-output-head {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    align-items: center;
    gap: .5rem;
    border-bottom: 1px solid var(--color-line);
    padding-bottom: .75rem;
  }
  .workbench-output-head h3 {
    color: var(--color-ink);
    font-size: .9rem;
    font-weight: 700;
  }
  .workbench-output-head span {
    color: var(--color-muted);
    font-size: .72rem;
  }
  .workbench-output pre {
    box-sizing: border-box;
    max-height: 28rem;
    overflow: auto;
    white-space: pre-wrap;
    overflow-wrap: anywhere;
    padding: .9rem 0;
    color: var(--color-ink);
    font: .78rem/1.65 ui-monospace, SFMono-Regular, Menlo, monospace;
  }
  .workbench-actions {
    display: flex;
    flex-wrap: wrap;
    gap: .5rem;
    border-top: 1px solid var(--color-line);
    padding-top: .75rem;
  }
  .workbench-actions button,
  .file-action {
    display: inline-flex;
    min-height: 44px;
    align-items: center;
    justify-content: center;
    border: 1px solid var(--color-brand);
    border-radius: .6rem;
    background: var(--color-brand);
    color: white;
    padding: .55rem .9rem;
    font-size: .85rem;
    font-weight: 700;
    text-align: center;
    transition: background-color .15s, color .15s, border-color .15s;
  }
  .workbench-actions button:hover,
  .file-action-primary:hover {
    background: var(--color-brand-soft);
    color: var(--color-brand);
  }
  .workbench-actions button.secondary,
  .file-action {
    background: transparent;
    color: var(--color-brand);
  }
  .workbench-actions button:disabled {
    cursor: not-allowed;
    opacity: .45;
  }
  :global(html[data-theme="dark"]) .workbench-actions button:not(.secondary) {
    background-color: #93c5fd;
    border-color: #93c5fd;
    color: #172033 !important;
  }
  :global(html[data-theme="dark"]) .workbench-actions button:not(.secondary):hover {
    background-color: #bfdbfe;
    border-color: #bfdbfe;
    color: #172033 !important;
  }
  .file-action:hover {
    background: var(--color-brand-soft);
  }
  .workbench-empty {
    display: grid;
    min-height: 7rem;
    place-content: center;
    border: 1px dashed var(--color-line);
    border-radius: .7rem;
    background: var(--surface-subtle);
    padding: 1.25rem;
    color: var(--color-muted);
    font-size: .85rem;
    line-height: 1.55;
  }
  .workbench-status {
    position: sticky;
    bottom: .5rem;
    width: fit-content;
    max-width: 100%;
    margin: 1rem auto 0;
    color: var(--color-brand);
    font-size: .8rem;
  }
  .architecture-preview {
    max-height: 32rem;
    overflow: auto;
    padding: .75rem 0;
  }
  .architecture-preview :global(svg) {
    display: block;
    width: 100%;
    height: auto;
    min-width: 0;
  }
  .architecture-source {
    border-top: 1px solid var(--color-line);
    padding-top: .8rem;
    color: var(--color-muted);
    font-size: .82rem;
  }
  .architecture-source h4 {
    color: var(--color-ink);
    font-weight: 700;
  }
  .architecture-source ul {
    display: grid;
    gap: .35rem;
    margin: .5rem 0 0;
    padding: 0;
    list-style: none;
  }
  .architecture-source strong {
    color: var(--color-ink);
  }
  .workbench-errors,
  .workbench-warnings {
    margin-top: 1rem;
    border-left: 3px solid #b45309;
    border-radius: .4rem;
    background: color-mix(in oklab, #b45309 7%, var(--color-paper-raised));
    padding: .75rem;
    color: var(--color-ink);
    font-size: .85rem;
  }
  .workbench-warnings {
    border-color: var(--color-brand);
    background: var(--surface-subtle);
  }
  .workbench-errors ul,
  .workbench-warnings ul {
    margin: .5rem 0 0;
    padding-left: 1.2rem;
    color: var(--color-muted);
  }
  .plan-waves {
    display: grid;
    gap: .8rem;
    margin: 1rem 0;
    padding: 0;
    list-style: none;
  }
  .plan-waves > li {
    border: 1px solid var(--color-line);
    border-radius: .65rem;
    padding: .75rem;
  }
  .plan-waves h4 {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    gap: .5rem;
    color: var(--color-ink);
    font-size: .85rem;
    font-weight: 700;
  }
  .plan-waves h4 span {
    color: var(--color-muted);
    font-size: .72rem;
    font-weight: 500;
  }
  .plan-waves ul {
    display: grid;
    gap: .65rem;
    margin: .75rem 0 0;
    padding: 0;
    list-style: none;
  }
  .plan-waves li li {
    display: grid;
    grid-template-columns: 5.25rem minmax(0, 1fr);
    gap: .15rem .6rem;
    border-top: 1px solid var(--color-line);
    padding: .65rem 0 0;
    font-size: .83rem;
  }
  .plan-waves li li strong {
    color: var(--color-brand);
    font-variant-numeric: tabular-nums;
  }
  .plan-waves li li span {
    color: var(--color-ink);
    font-weight: 600;
    overflow-wrap: anywhere;
  }
  .plan-waves li li small {
    grid-column: 2;
    color: var(--color-muted);
  }
  .gate-list {
    min-width: 0;
  }
  .gate-summary {
    display: flex;
    align-items: baseline;
    gap: .5rem;
    margin-bottom: .75rem;
    color: var(--color-muted);
    font-size: .85rem;
  }
  .gate-summary strong {
    color: var(--color-brand);
    font-size: 1.5rem;
    font-variant-numeric: tabular-nums;
  }
  .gate-item {
    border-bottom: 1px solid var(--color-line);
    padding: .85rem 0;
  }
  .gate-check {
    display: flex;
    gap: .75rem;
    cursor: pointer;
  }
  .gate-check input {
    width: 1.25rem;
    height: 1.25rem;
    flex: 0 0 auto;
    margin-top: .15rem;
    accent-color: var(--color-brand);
  }
  .gate-check strong {
    display: block;
    color: var(--color-ink);
    font-size: .85rem;
  }
  .gate-check small {
    display: block;
    margin-top: .2rem;
    color: var(--color-muted);
    font-size: .78rem;
    line-height: 1.5;
  }
  .gate-evidence {
    display: block;
    margin: .6rem 0 0 1.85rem;
    color: var(--color-muted);
    font-size: .75rem;
    font-weight: 600;
  }
  .gate-evidence input {
    font-size: 1rem;
    font-weight: 400;
  }
  .gate-missing {
    margin: .35rem 0 0 1.85rem;
    color: #b45309;
    font-size: .75rem;
  }
  @media (max-width: 860px) {
    .workbench-grid {
      grid-template-columns: minmax(0, 1fr);
    }
    .workbench-section {
      margin-top: 3.25rem;
      padding-top: 1.75rem;
    }
  }
  @media (max-width: 480px) {
    .workbench-presets {
      align-items: stretch;
    }
    .workbench-presets label {
      width: 100%;
    }
    .workbench-presets select {
      flex: 1 1 100%;
    }
    .workbench-presets button {
      width: 100%;
    }
    .workbench-actions button {
      flex: 1 1 auto;
    }
    .workbench-output {
      padding: .85rem;
    }
  }
</style>
