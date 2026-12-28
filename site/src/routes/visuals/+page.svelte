<script lang="ts">
  import { resolve } from '$app/paths';
  type View = 'bar' | 'dot' | 'donut';
  const stages = [
    { label: 'Understand', value: 32, detail: 'Define the outcome' },
    { label: 'Plan', value: 24, detail: 'Shape the work' },
    { label: 'Build', value: 18, detail: 'Implement deliberately' },
    { label: 'Verify', value: 16, detail: 'Prove it works' },
    { label: 'Maintain', value: 10, detail: 'Keep it dependable' }
  ];
  const total = stages.reduce((sum, stage) => sum + stage.value, 0);
  const circumference = 2 * Math.PI * 68;
  let selectedView = $state<View>('bar');
  const segments = stages.map((stage, index) => ({
    ...stage,
    length: (stage.value / total) * circumference,
    offset: -stages.slice(0, index).reduce((sum, item) => sum + (item.value / total) * circumference, 0)
  }));
</script>

<svelte:head>
  <title>Visual Explorer · ForgeKit</title>
  <meta name="description" content="Explore an interactive engineering workflow and lightweight chart patterns in ForgeKit." />
</svelte:head>

<main id="main-content" class="mx-auto w-full max-w-6xl px-6 pb-24 pt-10 sm:px-10 sm:pt-16">
  <header class="max-w-3xl">
    <a href={resolve('/')} class="text-sm font-semibold text-brand hover:underline">← ForgeKit home</a>
    <p class="mt-8 text-xs font-bold uppercase tracking-[0.18em] text-brand">Visual Explorer</p>
    <h1 class="mt-3 text-4xl font-semibold tracking-tight text-ink sm:text-5xl">See the system, not just the steps.</h1>
    <p class="mt-5 text-base leading-7 text-muted sm:text-lg">Explore how a clear engineering workflow connects, then switch between chart forms to see how the same information can answer different questions.</p>
  </header>

  <section class="mt-14" aria-labelledby="workflow-heading">
    <p class="text-xs font-bold uppercase tracking-[0.16em] text-brand">01 / Workflow map</p>
    <h2 id="workflow-heading" class="mt-2 text-2xl font-semibold tracking-tight text-ink">The engineering loop</h2>
    <p class="mt-2 text-sm leading-6 text-muted">A connected sequence, not five independent tasks. Each stage produces context the next stage needs.</p>
    <ol class="mt-7 grid list-none gap-3 p-0 sm:grid-cols-5">
      {#each stages as stage, index}
        <li class="relative min-w-0 border border-line bg-paper-raised p-4">
          <span class="text-xs font-bold tabular-nums text-brand">0{index + 1}</span>
          <h3 class="mt-3 text-base font-semibold text-ink">{stage.label}</h3>
          <p class="mt-1 text-xs leading-5 text-muted">{stage.detail}</p>
          {#if index < stages.length - 1}<span class="absolute -right-2 top-1/2 z-10 hidden -translate-y-1/2 bg-paper px-1 text-brand sm:block" aria-hidden="true">→</span>{/if}
        </li>
      {/each}
    </ol>
    <div class="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm">
      <a class="font-semibold text-brand hover:underline" href={resolve('guides/product-charter/')}>Understand ↗</a>
      <a class="font-semibold text-brand hover:underline" href={resolve('guides/first-project-workflow/')}>Plan ↗</a>
      <a class="font-semibold text-brand hover:underline" href={resolve('guides/ai-agent-guide/')}>Build ↗</a>
      <a class="font-semibold text-brand hover:underline" href={resolve('guides/quality-gates/')}>Verify ↗</a>
      <a class="font-semibold text-brand hover:underline" href={resolve('guides/maintenance-and-retirement/')}>Maintain ↗</a>
    </div>
  </section>

  <section class="mt-16 border-t border-line pt-10" aria-labelledby="chart-heading">
    <div class="flex flex-wrap items-end justify-between gap-5">
      <div class="max-w-2xl">
        <p class="text-xs font-bold uppercase tracking-[0.16em] text-brand">02 / Chart explorer</p>
        <h2 id="chart-heading" class="mt-2 text-2xl font-semibold tracking-tight text-ink">One dataset, three views.</h2>
        <p class="mt-2 text-sm leading-6 text-muted">Change the visual form without changing the underlying values. This is illustrative data, not ForgeKit telemetry.</p>
      </div>
      <div class="flex flex-wrap gap-2" role="group" aria-label="Chart type">
        <button class:chart-view-active={selectedView === 'bar'} class="chart-view" aria-pressed={selectedView === 'bar'} onclick={() => (selectedView = 'bar')}>Bars</button>
        <button class:chart-view-active={selectedView === 'dot'} class="chart-view" aria-pressed={selectedView === 'dot'} onclick={() => (selectedView = 'dot')}>Dots</button>
        <button class:chart-view-active={selectedView === 'donut'} class="chart-view" aria-pressed={selectedView === 'donut'} onclick={() => (selectedView = 'donut')}>Donut</button>
      </div>
    </div>
    <div class="mt-6 grid gap-8 border border-line bg-paper-raised p-5 sm:p-7 lg:grid-cols-[minmax(0,1fr)_15rem]">
      <div class="min-w-0">
        <div class="flex flex-wrap items-center justify-between gap-3">
          <h3 class="text-base font-semibold text-ink">Illustrative effort distribution</h3>
          <span class="text-xs text-muted">Sample units · total 100</span>
        </div>
        <div class="mt-6" aria-live="polite">
          {#if selectedView === 'bar'}
            <svg viewBox="0 0 390 250" role="img" aria-labelledby="bar-chart-title" aria-describedby="bar-chart-description" class="h-auto w-full">
              <title id="bar-chart-title">Horizontal bar chart of the five engineering stages</title>
              <desc id="bar-chart-description">Illustrative values: Understand 32, Plan 24, Build 18, Verify 16 and Maintain 10. The values are sample units, not measured project data.</desc>
              {#each stages as stage, index}
                <text x="0" y={30 + index * 44} fill="currentColor" class="chart-label">{stage.label}</text>
                <rect x="96" y={14 + index * 44} width="240" height="18" rx="4" fill="var(--color-line)" />
                <rect x="96" y={14 + index * 44} width={stage.value * 7.5} height="18" rx="4" fill="var(--color-brand)" opacity={1 - index * 0.12} />
                <text x={Math.min(350, 104 + stage.value * 7.5)} y={29 + index * 44} fill="currentColor" class="chart-value">{stage.value}</text>
              {/each}
            </svg>
          {:else if selectedView === 'dot'}
            <svg viewBox="0 0 390 270" role="img" aria-labelledby="dot-chart-title" aria-describedby="dot-chart-description" class="h-auto w-full">
              <title id="dot-chart-title">Dot plot comparing the five engineering stages</title>
              <desc id="dot-chart-description">Each independent category is shown on its own row, without implying a continuous trend. Understand 32, Plan 24, Build 18, Verify 16 and Maintain 10, in illustrative sample units.</desc>
              <line x1="96" y1="12" x2="96" y2="226" stroke="var(--color-line)" />
              {#each stages as stage, index}
                <text x="0" y={30 + index * 42} fill="currentColor" class="chart-label">{stage.label}</text>
                <line x1="96" y1={26 + index * 42} x2={96 + stage.value * 6} y2={26 + index * 42} stroke="var(--color-brand)" stroke-width="2" opacity="0.45" />
                <circle cx={96 + stage.value * 6} cy={26 + index * 42} r="5.5" fill="var(--color-brand)" />
                <text x={108 + stage.value * 6} y={30 + index * 42} fill="currentColor" class="chart-value">{stage.value}</text>
              {/each}
              <line x1="96" y1="226" x2="300" y2="226" stroke="var(--color-line)" />
              {#each [0, 10, 20, 30] as tick}
                <line x1={96 + tick * 6} y1="226" x2={96 + tick * 6} y2="231" stroke="var(--color-line)" />
                <text x={96 + tick * 6} y="248" text-anchor="middle" fill="currentColor" class="chart-label">{tick}</text>
              {/each}
            </svg>
          {:else}
            <div class="flex min-h-56 flex-wrap items-center justify-center gap-8 py-4">
              <svg viewBox="0 0 180 180" role="img" aria-labelledby="donut-chart-title" aria-describedby="donut-chart-description" class="w-48 max-w-full">
                <title id="donut-chart-title">Donut chart showing the illustrative share of each stage</title>
                <desc id="donut-chart-description">Understand 32 percent, Plan 24 percent, Build 18 percent, Verify 16 percent and Maintain 10 percent.</desc>
                <circle cx="90" cy="90" r="68" fill="none" stroke="var(--color-line)" stroke-width="24" />
                {#each segments as segment, index}
                  <circle cx="90" cy="90" r="68" fill="none" stroke="var(--color-brand)" stroke-width="24" stroke-dasharray={segment.length + ' ' + (circumference - segment.length)} stroke-dashoffset={segment.offset} transform="rotate(-90 90 90)" opacity={1 - index * 0.12} />
                {/each}
                <text x="90" y="86" text-anchor="middle" fill="currentColor" class="chart-center">100</text>
                <text x="90" y="104" text-anchor="middle" fill="currentColor" class="chart-label">sample</text>
              </svg>
              <ul class="m-0 grid list-none gap-2 p-0 text-sm">
                {#each stages as stage, index}
                  <li class="flex items-center gap-2 text-muted"><span class="size-2.5 rounded-full bg-brand" style={'opacity:' + (1 - index * 0.12)}></span><span>{stage.label}</span><strong class="ml-auto pl-4 text-ink">{stage.value}%</strong></li>
                {/each}
              </ul>
            </div>
          {/if}
        </div>
      </div>
      <aside class="border-t border-line pt-5 lg:border-l lg:border-t-0 lg:pl-6 lg:pt-0">
        <h3 class="text-sm font-semibold text-ink">Choose with intent</h3>
        <dl class="mt-4 space-y-4 text-sm">
          <div><dt class="font-semibold text-ink">Bars</dt><dd class="mt-1 leading-5 text-muted">Compare values across categories.</dd></div>
          <div><dt class="font-semibold text-ink">Dots</dt><dd class="mt-1 leading-5 text-muted">Compare independent categories without implying a continuous trend.</dd></div>
          <div><dt class="font-semibold text-ink">Donut</dt><dd class="mt-1 leading-5 text-muted">Show parts of a whole with few categories.</dd></div>
        </dl>
      </aside>
    </div>
    <div class="mt-5 overflow-x-auto border border-line">
      <table class="w-full min-w-[24rem] text-left text-sm">
        <caption>Illustrative values used by all three chart views</caption>
        <thead class="bg-paper-raised text-xs text-muted"><tr><th class="px-4 py-3 font-semibold">Stage</th><th class="px-4 py-3 text-right font-semibold">Sample value</th></tr></thead>
        <tbody>
          {#each stages as stage}
            <tr class="border-t border-line"><th scope="row" class="px-4 py-3 font-medium text-ink">{stage.label}</th><td class="px-4 py-3 text-right tabular-nums text-muted">{stage.value}</td></tr>
          {/each}
        </tbody>
      </table>
    </div>
  </section>
  <section class="mt-16 border-t border-line pt-8">
    <h2 class="text-xl font-semibold text-ink">Keep visualizations honest.</h2>
    <p class="mt-2 max-w-3xl text-sm leading-6 text-muted">A chart should answer one clear question, preserve access to its underlying values, work without color alone, and state where its data came from. Use real project evidence for operational metrics; never present sample values as live status.</p>
    <a href={resolve('guides/interface-design-and-data-visualization/')} class="mt-4 inline-flex min-h-11 items-center font-semibold text-brand hover:underline">Read the visualization guide ↗</a>
  </section>
</main>

<style>
  .chart-view { min-height: 2.75rem; border: 1px solid var(--color-line); border-radius: 0.5rem; padding: 0.55rem 0.9rem; color: var(--color-muted); font-size: 0.8rem; font-weight: 650; }
  .chart-view:hover, .chart-view-active { border-color: var(--color-brand); background: var(--color-brand-soft); color: var(--color-brand); }
  .chart-label { font: 11px ui-sans-serif, system-ui, sans-serif; }
  .chart-value { font: 700 11px ui-sans-serif, system-ui, sans-serif; }
  .chart-center { font: 700 24px ui-sans-serif, system-ui, sans-serif; }
</style>
