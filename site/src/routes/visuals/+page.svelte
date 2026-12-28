<script lang="ts">
  import { resolve } from '$app/paths';
  import { buildAgentTask, buildArchitectureSvg, buildImplementationPlan, buildProjectBrief, buildRequirementsSpec, parseImplementationPlan } from '../../lib/workbench';

  let projectName=$state(''), problem=$state(''), users=$state(''), outcome=$state(''), constraints=$state(''), stack=$state('');
  let requirements=$state('');
  let taskLines=$state('TASK-01 | Confirm project outcome\nTASK-02 | Define requirements | TASK-01\nTASK-03 | Design the solution | TASK-02\nTASK-04 | Implement the first slice | TASK-03\nTASK-05 | Verify acceptance criteria | TASK-04');
  let architectureComponents=$state('Browser interface\nApplication service\nDomain logic\nData store');
  let copied=$state('');
  let gates=$state([
    {label:'Scope and non-goals are agreed',detail:'The intended outcome and exclusions are explicit.',checked:false},
    {label:'Requirements have testable acceptance criteria',detail:'Each important behavior can be verified.',checked:false},
    {label:'Security and privacy have been reviewed',detail:'Trust boundaries, data handling and permissions are understood.',checked:false},
    {label:'Dependencies and licenses have been checked',detail:'Versions, advisories, compatibility and license obligations are reviewed.',checked:false},
    {label:'Automated tests pass',detail:'Relevant unit, integration and regression checks pass.',checked:false},
    {label:'Accessibility and responsive behavior are verified',detail:'Keyboard, focus, contrast and narrow layouts are checked.',checked:false},
    {label:'Production build and deployment checks pass',detail:'The release artifact is traceable to the intended source commit.',checked:false},
    {label:'Recovery and ownership are documented',detail:'Recovery, known limitations and operational ownership are clear.',checked:false}
  ]);
  const briefInput=$derived({name:projectName,problem,users,outcome,constraints,stack});
  const briefOutput=$derived(buildProjectBrief(briefInput));
  const requirementsOutput=$derived(buildRequirementsSpec(requirements));
  const planResult=$derived(parseImplementationPlan(taskLines));
  const planOutput=$derived(buildImplementationPlan(taskLines));
  const architectureList=$derived(architectureComponents.split(/\r?\n/).map((item)=>item.trim()).filter(Boolean).slice(0,8));
  const architectureSvg=$derived(buildArchitectureSvg(architectureList));
  const agentOutput=$derived(buildAgentTask(briefInput,requirementsOutput,planOutput));
  const checkedCount=$derived(gates.filter((gate)=>gate.checked).length);
  const qualityOutput=$derived(['# Release readiness checklist','','Status: '+checkedCount+' of '+gates.length+' checks complete.','',...gates.map((gate)=>(gate.checked?'- [x] ':'- [ ] ')+gate.label+'\n  '+gate.detail),'',checkedCount===gates.length?'All checklist items are marked complete. This is a self-assessment, not an independent release approval.':'Do not treat this project as release-ready until every applicable check is complete and supported by evidence.',''].join('\n'));

  async function copyOutput(value:string,label:string) {
    try { await navigator.clipboard.writeText(value); copied=label+' copied'; }
    catch { copied='Clipboard unavailable. Use Download instead.'; }
  }
  function downloadOutput(value:string,filename:string,type='text/markdown') {
    const blob=new Blob([value],{type:type+';charset=utf-8'});
    const url=URL.createObjectURL(blob);
    const anchor=document.createElement('a');
    anchor.href=url; anchor.download=filename; anchor.click(); URL.revokeObjectURL(url);
    copied=filename+' downloaded';
  }
</script>

<svelte:head>
  <title>Engineering Workbench · ForgeKit</title>
  <meta name="description" content="Turn project context into a brief, requirements, dependency-aware plan, architecture diagram, agent task and release checklist. All processing stays in your browser." />
  <link rel="canonical" href="https://leenusdarnal.github.io/ForgeKit/visuals/" />
</svelte:head>

<main id="main-content" class="mx-auto w-full max-w-6xl px-6 pb-24 pt-10 sm:px-10 sm:pt-14">
  <header class="max-w-3xl">
    <a href={resolve('/')} class="text-sm font-semibold text-brand hover:underline">← ForgeKit home</a>
    <p class="mt-8 text-xs font-bold uppercase tracking-[0.18em] text-brand">ForgeKit tools</p>
    <h1 class="mt-3 text-4xl font-semibold tracking-tight text-ink sm:text-5xl">Engineering Workbench</h1>
    <p class="mt-5 text-base leading-7 text-muted sm:text-lg">Turn an idea into usable engineering artifacts. Create a brief, shape requirements, order implementation work, sketch architecture, prepare an agent and check release readiness.</p>
    <p class="mt-4 text-sm leading-6 text-muted">Runs locally in this page. Your inputs are not uploaded or saved by ForgeKit. Copy or download the outputs you want to keep.</p>
  </header>

  <nav aria-label="Workbench tools" class="mt-9 flex flex-wrap gap-2 border-y border-line py-4 text-sm">
    <a class="workbench-nav" href="#project-brief">01 Brief</a><a class="workbench-nav" href="#requirements">02 Requirements</a><a class="workbench-nav" href="#architecture">03 Architecture</a><a class="workbench-nav" href="#implementation-plan">04 Plan</a><a class="workbench-nav" href="#agent-task">05 Agent task</a><a class="workbench-nav" href="#release-readiness">06 Release checks</a>
  </nav>

  <section id="project-brief" class="workbench-section" aria-labelledby="brief-heading">
    <div class="workbench-heading"><p class="workbench-kicker">01 / Understand</p><h2 id="brief-heading">Project brief generator</h2><p>Capture the problem and desired outcome before committing to a solution. Unknowns are marked as TBD in the generated brief.</p></div>
    <div class="workbench-grid">
      <div class="workbench-fields">
        <label>Project name<input bind:value={projectName} placeholder="e.g. Field Notes" /></label>
        <label>Problem to solve<textarea bind:value={problem} rows="3" placeholder="What is difficult today? Describe the problem, not the feature you want."></textarea></label>
        <label>Intended users<textarea bind:value={users} rows="2" placeholder="Who experiences this problem?"></textarea></label>
        <label>Desired outcome<textarea bind:value={outcome} rows="2" placeholder="What should users be able to do better?"></textarea></label>
        <label>Constraints<textarea bind:value={constraints} rows="2" placeholder="Security, privacy, budget, timeline, compatibility, operations…"></textarea></label>
        <label>Preferred stack (optional)<input bind:value={stack} placeholder="Leave blank if not decided" /></label>
      </div>
      <div class="workbench-output"><div class="workbench-output-head"><h3>Generated project brief</h3><span>Markdown</span></div><pre>{briefOutput}</pre><div class="workbench-actions"><button type="button" onclick={()=>copyOutput(briefOutput,'Project brief')}>Copy brief</button><button type="button" class="secondary" onclick={()=>downloadOutput(briefOutput,'project-brief.md')}>Download .md</button></div></div>
    </div>
  </section>

  <section id="requirements" class="workbench-section" aria-labelledby="requirements-heading">
    <div class="workbench-heading"><p class="workbench-kicker">02 / Specify</p><h2 id="requirements-heading">Requirements visualizer</h2><p>Enter one requirement per line. ForgeKit assigns stable IDs and creates a first-pass acceptance criterion for each. Review and refine criteria before approval.</p></div>
    <div class="workbench-grid">
      <label class="workbench-field">Requirements, one per line<textarea bind:value={requirements} rows="8" placeholder="Users can create a project brief&#10;Users can export the brief as Markdown&#10;The interface works with a keyboard"></textarea></label>
      <div class="workbench-output"><div class="workbench-output-head"><h3>Requirements and acceptance criteria</h3><span>{requirements.trim()?requirements.trim().split(/\r?\n/).filter(Boolean).length:0} input lines</span></div>{#if requirementsOutput}<pre>{requirementsOutput}</pre>{:else}<p class="workbench-empty">Add requirements to generate a specification.</p>{/if}<div class="workbench-actions"><button type="button" disabled={!requirementsOutput} onclick={()=>copyOutput(requirementsOutput,'Requirements')}>Copy specification</button><button type="button" class="secondary" disabled={!requirementsOutput} onclick={()=>downloadOutput(requirementsOutput,'requirements.md')}>Download .md</button></div></div>
    </div>
  </section>

  <section id="architecture" class="workbench-section" aria-labelledby="architecture-heading">
    <div class="workbench-heading"><p class="workbench-kicker">03 / Design</p><h2 id="architecture-heading">Architecture visualizer</h2><p>List components in the order requests or data move through them. This creates an editable SVG flow, not an inferred architecture. Replace example labels with your actual components.</p></div>
    <div class="workbench-grid">
      <label class="workbench-field">Components, one per line (up to 8)<textarea bind:value={architectureComponents} rows="7" placeholder="Browser interface&#10;API service&#10;Domain layer&#10;Database"></textarea></label>
      <div class="workbench-output"><div class="workbench-output-head"><h3>Architecture flow</h3><span>{architectureList.length} components</span></div>{#if architectureList.length}<div class="architecture-preview">{@html architectureSvg}</div>{:else}<p class="workbench-empty">Add at least one component to draw the architecture flow.</p>{/if}<div class="workbench-actions"><button type="button" disabled={!architectureList.length} onclick={()=>downloadOutput(architectureSvg,'architecture.svg','image/svg+xml')}>Download SVG</button><button type="button" class="secondary" disabled={!architectureList.length} onclick={()=>copyOutput(architectureSvg,'Architecture SVG')}>Copy SVG source</button></div></div>
    </div>
  </section>

  <section id="implementation-plan" class="workbench-section" aria-labelledby="plan-heading">
    <div class="workbench-heading"><p class="workbench-kicker">04 / Plan</p><h2 id="plan-heading">Dependency-aware implementation planner</h2><p>Enter one task per line: <code>TASK-ID | Task title | TASK-DEPENDENCY-01,TASK-DEPENDENCY-02</code>. Dependencies are optional. The planner orders tasks and flags missing IDs or cycles.</p></div>
    <div class="workbench-grid">
      <label class="workbench-field">Task definitions<textarea bind:value={taskLines} rows="9" spellcheck="false"></textarea></label>
      <div class="workbench-output"><div class="workbench-output-head"><h3>Execution order</h3><span>{planResult.ordered.length} / {planResult.tasks.length} ordered</span></div>{#if planResult.errors.length}<div class="workbench-errors" role="alert"><strong>Fix the dependency issues:</strong><ul>{#each planResult.errors as error}<li>{error}</li>{/each}</ul></div>{:else}<ol class="plan-order">{#each planResult.ordered as task}<li><strong>{task.id}</strong><span>{task.title}</span><small>{task.dependencies.length?'After '+task.dependencies.join(', '):'No prerequisites'}</small></li>{/each}</ol>{/if}<div class="workbench-actions"><button type="button" disabled={!!planResult.errors.length||!planResult.tasks.length} onclick={()=>copyOutput(planOutput,'Implementation plan')}>Copy plan</button><button type="button" class="secondary" disabled={!!planResult.errors.length||!planResult.tasks.length} onclick={()=>downloadOutput(planOutput,'implementation-plan.md')}>Download .md</button></div></div>
    </div>
  </section>

  <section id="agent-task" class="workbench-section" aria-labelledby="agent-heading">
    <div class="workbench-heading"><p class="workbench-kicker">05 / Delegate</p><h2 id="agent-heading">Coding-agent task generator</h2><p>Combine the current brief, requirements and ordered plan into copy-ready instructions. It does not send data to an AI service.</p></div>
    <div class="workbench-output"><div class="workbench-output-head"><h3>Agent instruction</h3><span>Plain Markdown prompt</span></div><pre>{agentOutput}</pre><div class="workbench-actions"><button type="button" onclick={()=>copyOutput(agentOutput,'Agent task')}>Copy agent task</button><button type="button" class="secondary" onclick={()=>downloadOutput(agentOutput,'agent-task.md')}>Download .md</button></div></div>
  </section>

  <section id="release-readiness" class="workbench-section" aria-labelledby="release-heading">
    <div class="workbench-heading"><p class="workbench-kicker">06 / Verify</p><h2 id="release-heading">Quality and release readiness</h2><p>Check each item only when you have evidence. This is a self-assessment checklist, not an automatic certification or deployment gate.</p></div>
    <div class="workbench-grid">
      <div class="gate-list"><div class="gate-summary"><strong>{checkedCount} of {gates.length}</strong><span>checks marked complete</span></div>{#each gates as gate,index}<label class="gate-item"><input type="checkbox" bind:checked={gates[index].checked}/><span><strong>{gate.label}</strong><small>{gate.detail}</small></span></label>{/each}<p class="text-sm text-muted">{checkedCount===gates.length?'All items are marked complete. Retain evidence and obtain the required owner approval.':'Not all applicable checks are complete. Do not claim release readiness yet.'}</p></div>
      <div class="workbench-output"><div class="workbench-output-head"><h3>Release checklist</h3><span>Markdown</span></div><pre>{qualityOutput}</pre><div class="workbench-actions"><button type="button" onclick={()=>copyOutput(qualityOutput,'Release checklist')}>Copy checklist</button><button type="button" class="secondary" onclick={()=>downloadOutput(qualityOutput,'release-checklist.md')}>Download .md</button></div></div>
    </div>
  </section>

  <p class="workbench-status" aria-live="polite">{copied}</p>
  <footer class="mt-16 border-t border-line pt-6 text-sm text-muted"><p>These tools generate drafts, not approved engineering decisions. Validate outputs against your repository, users, security requirements and operating constraints.</p><a class="mt-3 inline-flex font-semibold text-brand hover:underline" href={resolve('templates/')}>Browse the canonical ForgeKit templates ↗</a></footer>
</main>

<style>
  .workbench-section{margin-top:4.5rem;border-top:1px solid var(--color-line);padding-top:2.25rem;scroll-margin-top:2rem}
  .workbench-heading{max-width:48rem;margin-bottom:1.5rem}
  .workbench-heading h2{margin-top:.5rem;color:var(--color-ink);font-size:clamp(1.5rem,3vw,2rem);font-weight:650;letter-spacing:-.025em}
  .workbench-heading p:not(.workbench-kicker){margin-top:.65rem;color:var(--color-muted);font-size:.925rem;line-height:1.65}
  .workbench-kicker{color:var(--color-brand);font-size:.7rem;font-weight:750;letter-spacing:.16em;text-transform:uppercase}
  .workbench-grid{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:1.25rem;align-items:start}
  .workbench-fields,.workbench-field{display:grid;gap:1rem;min-width:0}
  .workbench-fields label,.workbench-field{color:var(--color-ink);font-size:.875rem;font-weight:600}
  .workbench-fields input,.workbench-fields textarea,.workbench-field textarea{display:block;width:100%;margin-top:.4rem;border:1px solid var(--color-line);border-radius:.5rem;background:var(--color-paper-raised);color:var(--color-ink);padding:.7rem .8rem;font:inherit;font-weight:400;line-height:1.5}
  .workbench-fields textarea,.workbench-field textarea{resize:vertical}
  .workbench-fields input:focus-visible,.workbench-fields textarea:focus-visible,.workbench-field textarea:focus-visible,.gate-item input:focus-visible{outline:2px solid var(--color-brand);outline-offset:2px}
  .workbench-output{min-width:0;border:1px solid var(--color-line);background:var(--color-paper-raised);padding:1rem}
  .workbench-output-head{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:.5rem;border-bottom:1px solid var(--color-line);padding-bottom:.75rem}
  .workbench-output-head h3{color:var(--color-ink);font-size:.9rem;font-weight:700}
  .workbench-output-head span{color:var(--color-muted);font-size:.72rem}
  .workbench-output pre{max-height:28rem;overflow:auto;white-space:pre-wrap;overflow-wrap:anywhere;padding:.9rem 0;color:var(--color-ink);font:.78rem/1.65 ui-monospace,SFMono-Regular,Menlo,monospace}
  .workbench-actions{display:flex;flex-wrap:wrap;gap:.5rem;border-top:1px solid var(--color-line);padding-top:.75rem}
  .workbench-actions button{min-height:2.75rem;border:1px solid var(--color-brand);border-radius:.45rem;background:var(--color-brand);color:white;padding:.55rem .85rem;font-size:.8rem;font-weight:700}
  .workbench-actions button.secondary{background:transparent;color:var(--color-brand)}
  .workbench-actions button:disabled{cursor:not-allowed;opacity:.45}
  .workbench-nav{min-height:2.5rem;display:inline-flex;align-items:center;border:1px solid var(--color-line);border-radius:999px;padding:.35rem .8rem;color:var(--color-muted);font-weight:600}
  .workbench-nav:hover{border-color:var(--color-brand);color:var(--color-brand)}
  .workbench-empty{padding:2rem .5rem;color:var(--color-muted);font-size:.85rem}
  .workbench-status{position:sticky;bottom:.5rem;width:fit-content;max-width:100%;margin:1rem auto 0;color:var(--color-brand);font-size:.8rem}
  .architecture-preview{max-height:26rem;overflow:auto;padding:.75rem 0}
  .architecture-preview :global(svg){display:block;width:100%;height:auto;min-width:0}
  .workbench-errors{margin-top:1rem;border-left:3px solid #b45309;padding:.75rem;color:var(--color-ink);font-size:.85rem}
  .workbench-errors ul{margin:.5rem 0 0;padding-left:1.2rem;color:var(--color-muted)}
  .plan-order{display:grid;gap:.6rem;margin:1rem 0;padding:0;list-style:none}
  .plan-order li{display:grid;grid-template-columns:5rem minmax(0,1fr);gap:.15rem .6rem;border-bottom:1px solid var(--color-line);padding:.6rem 0;font-size:.83rem}
  .plan-order li strong{color:var(--color-brand);font-variant-numeric:tabular-nums}
  .plan-order li span{color:var(--color-ink);font-weight:600;overflow-wrap:anywhere}
  .plan-order li small{grid-column:2;color:var(--color-muted)}
  .gate-list{min-width:0}
  .gate-summary{display:flex;align-items:baseline;gap:.5rem;margin-bottom:.75rem;color:var(--color-muted);font-size:.85rem}
  .gate-summary strong{color:var(--color-brand);font-size:1.5rem;font-variant-numeric:tabular-nums}
  .gate-item{display:flex;gap:.75rem;border-bottom:1px solid var(--color-line);padding:.85rem 0;cursor:pointer}
  .gate-item input{width:1.1rem;height:1.1rem;flex:0 0 auto;margin-top:.15rem;accent-color:var(--color-brand)}
  .gate-item strong{display:block;color:var(--color-ink);font-size:.85rem}
  .gate-item small{display:block;margin-top:.2rem;color:var(--color-muted);font-size:.78rem;line-height:1.5}
  @media(max-width:760px){.workbench-grid{grid-template-columns:minmax(0,1fr)}}
</style>
