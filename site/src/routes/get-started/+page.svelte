<script lang="ts">
  import { resolve } from '$app/paths';

  const steps = [
    { number: '01', title: 'Understand the outcome', text: 'Clarify the problem, users, constraints and what success means.', href: '/guides/product-charter/', link: 'Read the Product Charter' },
    { number: '02', title: 'Set up the project', text: 'Establish repository context and complete the project brief.', href: '/guides/first-project-workflow/', link: 'Follow the first-project workflow' },
    { number: '03', title: 'Give your agent context', text: 'Adapt agent instructions and choose the skills relevant to the work.', href: '/guides/ai-agent-guide/', link: 'Prepare your AI agent' },
    { number: '04', title: 'Plan before building', text: 'Write a project-specific plan with testable acceptance criteria.', href: '/templates/project-plan/', link: 'Use the project plan template' },
    { number: '05', title: 'Verify and prepare release', text: 'Require evidence, review risks and prepare for responsible release.', href: '/guides/quality-gates/', link: 'Apply the quality gates' }
  ];
</script>

<svelte:head>
  <title>Get started · ForgeKit</title>
  <meta name="description" content="Choose a focused path for a new project, an existing repository, a bug fix or a user-interface change." />
  <link rel="canonical" href={'https://leenusdarnal.github.io/ForgeKit/get-started/'} />
  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="ForgeKit" />
  <meta property="og:title" content="Get started · ForgeKit" />
  <meta property="og:description" content="Choose a focused path for a new project, an existing repository, a bug fix or a user-interface change." />
  <meta property="og:url" content={'https://leenusdarnal.github.io/ForgeKit/get-started/'} />
  <meta name="twitter:title" content="Get started · ForgeKit" />
  <meta name="twitter:description" content="Choose a focused path for a new project, an existing repository, a bug fix or a user-interface change." />
</svelte:head>

<main class="mx-auto w-full max-w-5xl px-6 py-12 sm:px-10 sm:py-14">
  <a href={resolve('')} class="text-sm font-medium text-muted transition hover:text-brand">← Back to ForgeKit</a>
  <header class="motion-enter mt-10 max-w-3xl">
    <p class="text-xs font-semibold uppercase tracking-[0.18em] text-brand">Choose your path</p>
    <h1 class="mt-3 text-4xl font-semibold tracking-tight text-ink sm:text-5xl">Start with the work in front of you.</h1>
    <p class="mt-5 text-lg leading-8 text-muted">Choose the route that matches your task. The focused paths below link to the canonical guidance; the five-step project workflow remains available when you are starting something new.</p>
  </header>

  <section aria-labelledby="choose-path" class="mt-10">
    <div class="max-w-2xl">
      <p class="text-xs font-semibold uppercase tracking-[0.18em] text-brand">Choose your starting point</p>
      <h2 id="choose-path" class="mt-2 text-2xl font-semibold tracking-tight text-ink">Pick the path that fits.</h2>
      <p class="mt-2 text-sm leading-6 text-muted">You do not need the full project setup path for every task. Choose the closest match and follow only the relevant guidance.</p>
    </div>
    <ul aria-labelledby="choose-path" class="mt-5 grid list-none gap-x-8 p-0 sm:grid-cols-2">
      <li class="min-w-0">
        <a href={resolve('guides/first-project-workflow/')} class="group flex min-w-0 flex-col border-b border-line py-4 transition-colors hover:bg-paper-raised">
          <span class="font-semibold text-ink">Start a new project</span>
          <span class="mt-2 text-sm leading-6 text-muted">Define the outcome, set constraints and prepare a small first milestone.</span>
          <span class="mt-4 inline-flex text-sm font-semibold text-brand">First Project Workflow →</span>
        </a>
      </li>
      <li class="min-w-0">
        <a href={resolve('guides/first-project-workflow/#choose-the-smallest-reading-set')} class="group flex min-w-0 flex-col border-b border-line py-4 transition-colors hover:bg-paper-raised">
          <span class="font-semibold text-ink">Improve an existing project</span>
          <span class="mt-2 text-sm leading-6 text-muted">Understand the current repository and preserve working decisions before changing anything.</span>
          <span class="mt-4 inline-flex text-sm font-semibold text-brand">Existing-project path →</span>
        </a>
      </li>
      <li class="min-w-0">
        <a href={resolve('skills/debug-and-verify/')} class="group flex min-w-0 flex-col border-b border-line py-4 transition-colors hover:bg-paper-raised">
          <span class="font-semibold text-ink">Fix a bug</span>
          <span class="mt-2 text-sm leading-6 text-muted">Reproduce the problem, find its root cause and verify a focused correction.</span>
          <span class="mt-4 inline-flex text-sm font-semibold text-brand">Debug and Verify →</span>
        </a>
      </li>
      <li class="min-w-0">
        <a href={resolve('guides/agent-design-guide/')} class="group flex min-w-0 flex-col border-b border-line py-4 transition-colors hover:bg-paper-raised">
          <span class="font-semibold text-ink">Change a user interface</span>
          <span class="mt-2 text-sm leading-6 text-muted">Work with the existing design system and verify interaction, responsiveness and accessibility.</span>
          <span class="mt-4 inline-flex text-sm font-semibold text-brand">Agent Design Guide →</span>
        </a>
      </li>
    </ul>
  </section>

  <ol class="mt-12 divide-y divide-line border-y border-line">
    {#each steps as step}
      <li class="grid gap-3 py-5 sm:grid-cols-[3rem_minmax(0,1fr)] sm:gap-5">
        <span class="pt-1 text-sm font-bold tabular-nums tracking-wide text-muted">{step.number}</span>
        <div>
          <h2 class="text-xl font-semibold tracking-tight text-ink">{step.title}</h2>
          <p class="mt-2 max-w-2xl text-sm leading-6 text-muted">{step.text}</p>
          <a href={resolve(step.href.replace(/^\//, ''))} class="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-brand transition hover:gap-3">{step.link} <span aria-hidden="true">→</span></a>
        </div>
      </li>
    {/each}
  </ol>

  <section class="mt-10 flex flex-col gap-4 border-y border-line py-7 sm:flex-row sm:items-center sm:justify-between">
    <div class="max-w-2xl">
      <p class="text-xs font-semibold uppercase tracking-[0.18em] text-brand">Ready to begin?</p>
      <h2 class="mt-2 text-2xl font-semibold tracking-tight text-ink">Start with a project brief.</h2>
      <p class="mt-2 text-sm leading-6 text-muted">Write down the outcome and constraints before asking an agent to implement anything.</p>
    </div>
    <a href={resolve('templates/project-brief/')} class="inline-flex min-h-11 shrink-0 items-center justify-center rounded-lg bg-brand px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand/90">Open the project brief →</a>
  </section>
</main>
