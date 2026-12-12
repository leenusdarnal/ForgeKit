<script lang="ts">
  import { resolve } from '$app/paths';
  import type { PageData } from './$types';

  let { data }: { data: PageData } = $props();

  const sectionNames: Record<string, string> = {
    guides: 'Guides',
    skills: 'Skills',
    templates: 'Templates',
    examples: 'Examples',
    about: 'About ForgeKit'
  };
</script>

<svelte:head>
  <title>{sectionNames[data.section] ?? data.section} · ForgeKit</title>
  <meta name="description" content="Browse the ForgeKit {sectionNames[data.section] ?? data.section} collection." />
</svelte:head>

<main class="mx-auto w-full max-w-6xl px-6 py-14 sm:px-10">
  <div class="mb-10 max-w-2xl motion-enter">
    <a href={resolve('')} class="text-sm font-medium text-muted transition hover:text-brand">ForgeKit / Home</a>
    <p class="mt-8 text-xs font-semibold uppercase tracking-[0.18em] text-brand">Explore the library</p>
    <h1 class="mt-3 text-4xl font-semibold tracking-tight text-ink sm:text-5xl">
      {sectionNames[data.section] ?? data.section}
    </h1>
    <p class="mt-4 text-lg leading-8 text-muted">
      Choose a guide, skill or template to continue your project journey.
    </p>
  </div>

  <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
    {#each data.articles as article}
      <a
        href={resolve(article.section + '/' + article.slug + '/')}
        class="group rounded-2xl border border-line bg-white/85 p-6 shadow-sm transition duration-200 hover:-translate-y-1 hover:border-brand/35 hover:shadow-lg hover:shadow-brand/5 motion-safe:animate-[forgekit-enter_420ms_var(--ease-smooth)_both]"
      >
        <div class="mb-5 flex items-center justify-between">
          <span class="rounded-full bg-brand-soft px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide text-brand">{article.section}</span>
          <span aria-hidden="true" class="text-lg text-muted transition duration-200 group-hover:translate-x-1 group-hover:text-brand">↗</span>
        </div>
        <h2 class="text-lg font-semibold tracking-tight text-ink transition group-hover:text-brand">{article.title}</h2>
        <p class="mt-3 text-sm leading-6 text-muted">{article.summary}</p>
        <p class="mt-6 text-xs font-medium text-muted">{article.readingMinutes} min read</p>
      </a>
    {/each}
  </div>
</main>
