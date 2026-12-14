<script lang="ts">
  import { resolve } from '$app/paths';

  const pathways = [
    {
      number: '01',
      title: 'Start a project',
      description: 'Turn an idea into a brief, a plan and a clear first milestone.',
      href: 'get-started/',
      action: 'Follow the starter path',
      accent: 'from-brand/10 to-brand/0'
    },
    {
      number: '02',
      title: 'Improve an existing project',
      description: 'Review quality, architecture, reliability and the work still to do.',
      href: 'guides/quality-gates/',
      action: 'Review your project',
      accent: 'from-emerald-500/10 to-emerald-500/0'
    },
    {
      number: '03',
      title: 'Work with an AI agent',
      description: 'Give your agent the context, boundaries and verification steps it needs.',
      href: 'guides/ai-agent-guide/',
      action: 'Prepare your agent',
      accent: 'from-violet-500/10 to-violet-500/0'
    }
  ];

  const journey = [
    { number: '01', label: 'Understand', detail: 'Define the outcome', href: 'guides/product-charter/' },
    { number: '02', label: 'Plan', detail: 'Shape the work', href: 'guides/project-setup/' },
    { number: '03', label: 'Build', detail: 'Work with your agent', href: 'guides/ai-agent-guide/' },
    { number: '04', label: 'Verify', detail: 'Prove it works', href: 'guides/quality-gates/' },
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
  <link rel="canonical" href={new URL(resolve('').replace(/^\/+/, ''), 'https://leenusdarnal.github.io/ForgeKit/').href} />
  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="ForgeKit" />
  <meta property="og:title" content="ForgeKit — Build software properly" />
  <meta property="og:description" content="A practical, technology-neutral guide to starting, building, verifying and maintaining software with AI agents." />
  <meta property="og:url" content={new URL(resolve('').replace(/^\/+/, ''), 'https://leenusdarnal.github.io/ForgeKit/').href} />
  <meta name="twitter:card" content="summary" />
  <meta name="twitter:title" content="ForgeKit — Build software properly" />
  <meta name="twitter:description" content="A practical, technology-neutral guide to starting, building, verifying and maintaining software with AI agents." />
</svelte:head>

<main class="mx-auto w-full max-w-7xl px-6 pb-24 pt-14 sm:px-10 sm:pt-20">
  <section class="grid items-end gap-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(18rem,0.7fr)]">
    <div class="motion-enter max-w-3xl">
      <p class="mb-5 inline-flex items-center gap-2 rounded-full border border-line bg-paper-raised px-3 py-1.5 text-xs font-semibold tracking-wide text-brand shadow-sm">
        <span class="size-1.5 rounded-full bg-brand"></span>
        A practical guide for AI-assisted engineering
      </p>
      <h1 class="max-w-3xl text-5xl font-semibold tracking-tight text-ink sm:text-6xl lg:text-7xl">
        Build software properly.
        <span class="text-brand">Whatever your stack.</span>
      </h1>
      <p class="mt-6 max-w-2xl text-lg leading-8 text-muted">
        ForgeKit helps you move from idea to a well-scoped, tested and maintainable project—with an AI coding agent as a disciplined engineering partner.
      </p>
    </div>

    <aside class="rounded-2xl border border-line bg-paper-raised p-6 shadow-sm motion-enter">
      <p class="text-[10px] font-bold uppercase tracking-[0.18em] text-brand">The ForgeKit approach</p>
      <p class="mt-3 text-xl font-semibold tracking-tight text-ink">Not another starter template.</p>
      <p class="mt-3 text-sm leading-6 text-muted">A reusable engineering process that works with your language, framework, hosting provider and AI coding agent.</p>
      <a href={resolve('guides/product-charter/')} class="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-brand transition hover:gap-3">Understand the principles <span aria-hidden="true">→</span></a>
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

    <div class="mt-7 grid gap-4 lg:grid-cols-3">
      {#each pathways as path, index}
        <a
          href={resolve(path.href)}
          class="pathway-card group relative isolate overflow-hidden rounded-2xl border border-line bg-paper-raised p-6 shadow-sm transition duration-200 hover:-translate-y-1 hover:border-brand/35 hover:shadow-lg hover:shadow-brand/5"
          style={'--card-delay:' + (index * 65) + 'ms'}
        >
          <div class="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-br {path.accent} opacity-0 transition-opacity duration-300 group-hover:opacity-100"></div>
          <div class="flex items-center justify-between">
            <span class="flex size-10 items-center justify-center rounded-xl bg-brand-soft text-xs font-bold text-brand">{path.number}</span>
            <span aria-hidden="true" class="text-lg text-muted transition duration-200 group-hover:translate-x-1 group-hover:text-brand">↗</span>
          </div>
          <h3 class="mt-6 text-xl font-semibold tracking-tight text-ink">{path.title}</h3>
          <p class="mt-3 min-h-12 text-sm leading-6 text-muted">{path.description}</p>
          <span class="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-brand">{path.action} <span aria-hidden="true" class="transition group-hover:translate-x-1">→</span></span>
        </a>
      {/each}
    </div>
  </section>

  <section class="mt-24" aria-labelledby="journey-heading">
    <div class="max-w-2xl">
      <p class="text-xs font-bold uppercase tracking-[0.18em] text-brand">A repeatable project journey</p>
      <h2 id="journey-heading" class="mt-2 text-3xl font-semibold tracking-tight text-ink sm:text-4xl">From first question to long-term quality.</h2>
      <p class="mt-4 text-sm leading-7 text-muted">Move through the whole lifecycle. Each stage links to the guide that helps you take the next practical step.</p>
    </div>

    <ol class="journey-track mt-9 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
      {#each journey as step, index}
        <li class="journey-step">
          <a href={resolve(step.href)} class="journey-link group block h-full rounded-2xl border border-line bg-paper-raised p-5 transition duration-200 hover:-translate-y-1 hover:border-brand/40 hover:shadow-md">
            <div class="flex items-center justify-between">
              <span class="text-[10px] font-bold tracking-[0.16em] text-muted">{step.number} / 05</span>
              <span class="journey-node" aria-hidden="true">{index + 1}</span>
            </div>
            <h3 class="mt-5 text-lg font-semibold tracking-tight text-ink transition group-hover:text-brand">{step.label}</h3>
            <p class="mt-2 text-xs leading-5 text-muted">{step.detail}</p>
            <span class="mt-5 inline-flex text-xs font-semibold text-brand">Explore stage →</span>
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
      <a href="https://github.com/leenusdarnal/ForgeKit" target="_blank" rel="noreferrer" class="text-sm font-semibold text-muted transition hover:text-brand">Browse the source repository ↗</a>
    </div>
    <div class="mt-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
      {#each collections as collection}
        <a href={resolve(collection.href)} class="group rounded-2xl border border-line bg-paper-raised p-5 transition duration-200 hover:-translate-y-0.5 hover:border-brand/35 hover:shadow-md">
          <p class="text-[10px] font-bold uppercase tracking-wide text-brand">{collection.count}</p>
          <h3 class="mt-3 text-lg font-semibold text-ink transition group-hover:text-brand">{collection.title}</h3>
          <p class="mt-2 text-xs leading-6 text-muted">{collection.description}</p>
          <span class="mt-5 inline-flex text-xs font-semibold text-muted transition group-hover:text-brand">Explore →</span>
        </a>
      {/each}
    </div>
  </section>

  <section class="mt-20 grid gap-5 rounded-3xl border border-line bg-paper-raised p-7 sm:p-10 lg:grid-cols-[1fr_auto] lg:items-center">
    <div class="max-w-3xl">
      <p class="text-xs font-bold uppercase tracking-[0.18em] text-brand">Design and visualization</p>
      <h2 class="mt-2 text-2xl font-semibold tracking-tight text-ink sm:text-3xl">Make complex information easier to understand.</h2>
      <p class="mt-3 text-sm leading-7 text-muted">Use clear interface patterns, purposeful motion and the right chart for the question. The guide includes practical review checklists for accessibility and data integrity.</p>
    </div>
    <a href={resolve('guides/interface-design-and-data-visualization/')} class="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-brand px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-brand/90">Read the UI guide <span aria-hidden="true">→</span></a>
  </section>
</main>
