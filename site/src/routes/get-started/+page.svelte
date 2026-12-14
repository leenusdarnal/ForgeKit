<script lang="ts">
  import { resolve } from '$app/paths';

  const steps = [
    { number: '01', title: 'Understand the outcome', text: 'Clarify the problem, users, constraints and what success means.', href: '/guides/product-charter/', link: 'Read the Product Charter' },
    { number: '02', title: 'Set up the project', text: 'Establish repository context and complete the project brief.', href: '/guides/project-setup/', link: 'Follow the setup guide' },
    { number: '03', title: 'Give your agent context', text: 'Adapt agent instructions and choose the skills relevant to the work.', href: '/guides/ai-agent-guide/', link: 'Prepare your AI agent' },
    { number: '04', title: 'Plan before building', text: 'Write a project-specific plan with testable acceptance criteria.', href: '/templates/project-plan/', link: 'Use the project plan template' },
    { number: '05', title: 'Verify and maintain', text: 'Require evidence, review risks and prepare for responsible release.', href: '/guides/quality-gates/', link: 'Apply the quality gates' }
  ];
</script>

<svelte:head>
  <title>Get started · ForgeKit</title>
  <meta name="description" content="A practical five-step path for starting a project with ForgeKit." />
  <link rel="canonical" href={new URL(resolve('get-started/').replace(/^\/+/, ''), 'https://leenusdarnal.github.io/ForgeKit/').href} />
  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="ForgeKit" />
  <meta property="og:title" content="Get started · ForgeKit" />
  <meta property="og:description" content="A practical five-step path for starting a project with ForgeKit." />
  <meta property="og:url" content={new URL(resolve('get-started/').replace(/^\/+/, ''), 'https://leenusdarnal.github.io/ForgeKit/').href} />
  <meta name="twitter:card" content="summary" />
  <meta name="twitter:title" content="Get started · ForgeKit" />
  <meta name="twitter:description" content="A practical five-step path for starting a project with ForgeKit." />
</svelte:head>

<main class="mx-auto w-full max-w-5xl px-6 py-14 sm:px-10">
  <a href={resolve('')} class="text-sm font-medium text-muted transition hover:text-brand">← Back to ForgeKit</a>
  <header class="motion-enter mt-10 max-w-3xl">
    <p class="text-xs font-semibold uppercase tracking-[0.18em] text-brand">Your first project</p>
    <h1 class="mt-3 text-4xl font-semibold tracking-tight text-ink sm:text-5xl">A clear path from idea to delivery.</h1>
    <p class="mt-5 text-lg leading-8 text-muted">Start with the essentials. Each step links to a canonical guide or template, so you can move at your own pace without choosing a prescribed technology stack.</p>
  </header>

  <ol class="mt-12 space-y-4">
    {#each steps as step}
      <li class="group relative grid gap-4 rounded-2xl border border-line bg-white/85 p-6 shadow-sm transition duration-200 hover:-translate-y-0.5 hover:border-brand/35 hover:shadow-md sm:grid-cols-[3rem_minmax(0,1fr)]">
        <span class="flex size-11 items-center justify-center rounded-xl bg-brand-soft text-sm font-bold text-brand">{step.number}</span>
        <div>
          <h2 class="text-xl font-semibold tracking-tight text-ink">{step.title}</h2>
          <p class="mt-2 max-w-2xl text-sm leading-6 text-muted">{step.text}</p>
          <a href={resolve(step.href.replace(/^\//, ''))} class="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-brand transition hover:gap-3">{step.link} <span aria-hidden="true">→</span></a>
        </div>
      </li>
    {/each}
  </ol>

  <div class="mt-10 rounded-2xl bg-ink p-7 text-white sm:p-9">
    <p class="text-xs font-semibold uppercase tracking-[0.18em] text-white/60">Ready to begin?</p>
    <h2 class="mt-3 text-2xl font-semibold tracking-tight">Start with a project brief.</h2>
    <p class="mt-2 max-w-xl text-sm leading-6 text-white/70">Write down the outcome and constraints before asking an agent to implement anything.</p>
    <a href={resolve('templates/project-brief/')} class="mt-6 inline-flex rounded-xl bg-white px-5 py-3 text-sm font-semibold text-ink transition hover:-translate-y-0.5 hover:bg-white/90">Open the project brief →</a>
  </div>
</main>
