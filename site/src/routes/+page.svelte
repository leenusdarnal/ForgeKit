<script lang="ts">
  import { resolve } from '$app/paths';

  const pathways = [
    {
      number: '01',
      title: 'Start a project',
      description: 'Turn an idea into a brief, a plan and a clear first milestone.',
      href: 'workbench/#project-brief',
      action: 'Open the project brief',
    },
    {
      number: '02',
      title: 'Improve an existing project',
      description: 'Review quality, architecture, reliability and the work still to do.',
      href: 'workbench/#adopt-forgekit',
      action: 'Prepare project adoption',
    },
    {
      number: '03',
      title: 'Work with an AI agent',
      description: 'Give your agent the context, boundaries and verification steps it needs.',
      href: 'guides/ai-agent-guide/',
      action: 'Prepare your agent',
    }
  ];

  const journey = [
    { number: '01', label: 'Understand', detail: 'Define the outcome', href: 'workbench/#project-brief' },
    { number: '02', label: 'Plan', detail: 'Shape the work', href: 'workbench/#implementation-plan' },
    { number: '03', label: 'Build', detail: 'Prepare your agent', href: 'workbench/#agent-task' },
    { number: '04', label: 'Verify', detail: 'Record release evidence', href: 'workbench/#release-readiness' },
    { number: '05', label: 'Maintain', detail: 'Keep it dependable', href: 'guides/maintenance-and-retirement/' }
  ];

  const collections = [
    { title: 'Guides', description: 'Understand the principles and follow the project lifecycle.', href: 'guides/', count: 'Practical guidance' },
    { title: 'Agent skills', description: 'Focused workflows for research, planning, review and verification.', href: 'skills/', count: 'Reusable capabilities' },
    { title: 'Templates', description: 'Copy-ready briefs, plans, specifications and checklists.', href: 'templates/', count: 'Ready to adapt' },
    { title: 'Examples', description: 'See how the lifecycle fits together in a worked project.', href: 'examples/', count: 'Learn by example' }
  ];
</script>

<svelte:head>
  <title>ForgeKit — Build software properly</title>
  <meta
    name="description"
    content="A practical, technology-neutral guide to starting, building, verifying and maintaining software with AI agents."
  />
  <link rel="canonical" href={'https://leenusdarnal.github.io/ForgeKit/'} />
  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="ForgeKit" />
  <meta property="og:title" content="ForgeKit — Build software properly" />
  <meta property="og:description" content="A practical, technology-neutral guide to starting, building, verifying and maintaining software with AI agents." />
  <meta property="og:url" content={'https://leenusdarnal.github.io/ForgeKit/'} />
  <meta name="twitter:title" content="ForgeKit — Build software properly" />
  <meta name="twitter:description" content="A practical, technology-neutral guide to starting, building, verifying and maintaining software with AI agents." />
</svelte:head>

<main class="mx-auto w-full max-w-7xl px-6 pb-24 pt-10 sm:px-10 sm:pt-20">
  <section class="grid items-end gap-8 lg:gap-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(18rem,0.7fr)]">
    <div class="motion-enter max-w-3xl">
      <p class="mb-5 inline-flex items-center gap-2 rounded-full border border-line bg-paper-raised px-3 py-1.5 text-xs font-semibold tracking-wide text-brand shadow-sm">
        <span class="size-1.5 rounded-full bg-brand"></span>
        A practical guide for AI-assisted engineering
      </p>
      <h1 class="max-w-3xl text-4xl font-semibold leading-[1.08] tracking-tight text-ink sm:text-6xl lg:text-7xl">
        Build software properly.
        <span class="text-brand">Whatever your stack.</span>
      </h1>
      <p class="mt-5 max-w-2xl text-base leading-7 text-muted sm:mt-6 sm:text-lg sm:leading-8">
        ForgeKit helps you move from idea to a well-scoped, tested and maintainable project—with an AI coding agent as a disciplined engineering partner.
      </p>
      <div class="mt-7 flex flex-wrap gap-3">
        <a href={resolve('workbench/')} class="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-brand px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-brand/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand">
          Open Engineering Workbench <span aria-hidden="true">→</span>
        </a>
        <a href={resolve('guides/')} class="inline-flex min-h-12 items-center justify-center rounded-lg border border-line bg-paper-raised px-5 py-3 text-sm font-semibold text-ink transition hover:border-brand/40 hover:text-brand focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand">
          Browse guides
        </a>
      </div>
    </div>

    <aside class="motion-enter border-l-2 border-brand/25 pl-5 sm:pl-6">
      <p class="text-[10px] font-bold uppercase tracking-[0.18em] text-brand">Agent quick reference</p>
      <p class="mt-3 text-xl font-semibold tracking-tight text-ink">One clear engineering loop.</p>
      <p class="mt-3 text-sm leading-6 text-muted">Inspect → Plan → Implement → Verify → Report. Use the smallest relevant skill, least privilege and evidence for every completion claim.</p>
      <a href={resolve('guides/ai-agent-guide/')} class="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-brand transition hover:gap-3">Open the agent guide <span aria-hidden="true">→</span></a>
    </aside>
  </section>

  <section class="mt-20" aria-labelledby="task-heading">
    <div class="flex flex-wrap items-end justify-between gap-4">
      <div>
        <p class="text-xs font-bold uppercase tracking-[0.18em] text-brand">Choose your starting point</p>
        <h2 id="task-heading" class="mt-2 text-3xl font-semibold tracking-tight text-ink sm:text-4xl">What are you trying to do?</h2>
      </div>
      <a href={resolve('get-started/')} class="text-sm font-semibold text-muted transition hover:text-brand">New to ForgeKit? Start here ↗</a>
    </div>

    <ul aria-labelledby="task-heading" class="mt-7 grid list-none gap-4 p-0 lg:grid-cols-3">
      {#each pathways as path}
        <li class="min-w-0">
          <a
            href={resolve(path.href)}
            class="pathway-card group block rounded-xl border border-line bg-paper-raised p-5 transition-colors duration-200 hover:border-brand/40 hover:bg-paper sm:p-6"
          >
            <span class="flex items-center justify-between">
              <span class="flex size-10 items-center justify-center rounded-xl bg-brand-soft text-xs font-bold text-brand">{path.number}</span>
              <span aria-hidden="true" class="text-lg text-muted transition duration-200 group-hover:translate-x-1 group-hover:text-brand">↗</span>
            </span>
            <h3 class="mt-6 text-xl font-semibold tracking-tight text-ink">{path.title}</h3>
            <p class="mt-3 min-h-12 text-sm leading-6 text-muted">{path.description}</p>
            <span class="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-brand">{path.action} <span aria-hidden="true" class="transition group-hover:translate-x-1">→</span></span>
          </a>
        </li>
      {/each}
    </ul>
  </section>

  <section class="mt-24" aria-labelledby="journey-heading">
    <div class="max-w-2xl">
      <p class="text-xs font-bold uppercase tracking-[0.18em] text-brand">A repeatable project journey</p>
      <h2 id="journey-heading" class="mt-2 text-3xl font-semibold tracking-tight text-ink sm:text-4xl">From first question to long-term quality.</h2>
      <p class="mt-4 text-sm leading-7 text-muted">Move through the whole lifecycle. Each stage links to the guide that helps you take the next practical step.</p>
    </div>

    <ol class="journey-track mt-8 grid divide-y divide-line border-y border-line sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-5">
      {#each journey as step}
        <li class="journey-step min-w-0">
          <a href={resolve(step.href)} class="journey-link group flex h-full gap-4 py-4 transition-colors hover:bg-paper-raised sm:flex-col sm:gap-3 sm:px-4 sm:py-5 lg:border-r lg:border-line lg:first:pl-0 lg:last:border-r-0">
            <span class="shrink-0 pt-0.5 text-xs font-bold tabular-nums tracking-wide text-muted">{step.number}</span>
            <span class="min-w-0">
              <h3 class="text-base font-semibold tracking-tight text-ink transition group-hover:text-brand">{step.label}</h3>
              <span class="mt-1 block text-sm leading-6 text-muted">{step.detail}</span>
              <span class="mt-3 inline-flex text-xs font-semibold text-brand">Explore guide →</span>
            </span>
          </a>
        </li>
      {/each}
    </ol>
    <p class="mt-4 text-xs text-muted">The journey is a guide, not a progress tracker. No activity is recorded.</p>
  </section>

  <section class="mt-24" aria-labelledby="library-heading">
    <div class="flex flex-wrap items-end justify-between gap-4">
      <div>
        <p class="text-xs font-bold uppercase tracking-[0.18em] text-brand">Explore the toolkit</p>
        <h2 id="library-heading" class="mt-2 text-3xl font-semibold tracking-tight text-ink sm:text-4xl">Everything has a place.</h2>
      </div>
      <a href={resolve('guides/')} class="text-sm font-semibold text-muted transition hover:text-brand">Explore all guides ↗</a>
    </div>
    <ul aria-label="Documentation collections" class="mt-7 grid list-none gap-x-8 p-0 sm:grid-cols-2">
      {#each collections as collection}
        <li class="min-w-0">
          <a href={resolve(collection.href)} class="group flex min-w-0 flex-col border-b border-line py-4 transition-colors hover:bg-paper-raised">
            <span class="text-[10px] font-bold uppercase tracking-wide text-muted">{collection.count}</span>
            <h3 class="mt-1 flex items-center justify-between gap-3 text-base font-semibold text-ink transition group-hover:text-brand">
              {collection.title}<span aria-hidden="true">→</span>
            </h3>
            <span class="mt-1 text-sm leading-6 text-muted">{collection.description}</span>
          </a>
        </li>
      {/each}
    </ul>
  </section>

  <section class="mt-16 flex flex-col gap-4 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
    <div class="max-w-2xl">
      <h2 class="text-lg font-semibold tracking-tight text-ink">Need interface guidance?</h2>
      <p class="mt-1 text-sm leading-6 text-muted">Use the practical guide to make interface and data-visualization decisions clear, accessible and consistent.</p>
    </div>
    <a href={resolve('guides/interface-design-and-data-visualization/')} class="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-brand hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand">Read the interface design guide <span aria-hidden="true">→</span></a>
  </section>

</main>
