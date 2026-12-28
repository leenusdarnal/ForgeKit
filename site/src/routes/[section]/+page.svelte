<script lang="ts">
  import { resolve } from '$app/paths';
  import type { PageData } from './$types';
  import type { JourneyStage } from '../../lib/content/catalog';

  let { data }: { data: PageData } = $props();
  let query = $state('');
  let selectedStage = $state<JourneyStage | 'All'>('All');
  let sortOrder = $state<'recommended' | 'title' | 'shortest' | 'longest'>('recommended');

  const normalizedSearchText = $derived(
    new Map(
      data.articles.map((article) => [
        article,
        (article.title + ' ' + article.summary + ' ' + article.plainText).toLocaleLowerCase()
      ])
    )
  );

  const sectionNames: Record<string, string> = {
    guides: 'Guides',
    skills: 'Skills',
    templates: 'Templates',
    examples: 'Examples',
    about: 'About ForgeKit'
  };

  const stages: JourneyStage[] = $derived(
    [...new Set(data.articles.flatMap((article) => article.journeyStage ? [article.journeyStage] : []))].sort()
  );

  const filteredArticles = $derived(
    data.articles.filter((article) => {
      const matchesStage = selectedStage === 'All' || article.journeyStage === selectedStage;
      const normalizedQuery = query.trim().toLocaleLowerCase();
      const matchesQuery = !normalizedQuery || (normalizedSearchText.get(article) ?? '').includes(normalizedQuery);
      return matchesStage && matchesQuery;
    })
  );

  const sortedArticles = $derived.by(() => {
    const articles = [...filteredArticles];
    const compareTitles = (left: (typeof articles)[number], right: (typeof articles)[number]) =>
      left.title.localeCompare(right.title, 'en', { sensitivity: 'base', numeric: true });

    if (sortOrder === 'title') return articles.sort(compareTitles);
    if (sortOrder === 'shortest') {
      return articles.sort((left, right) =>
        left.readingMinutes - right.readingMinutes || compareTitles(left, right)
      );
    }
    if (sortOrder === 'longest') {
      return articles.sort((left, right) =>
        right.readingMinutes - left.readingMinutes || compareTitles(left, right)
      );
    }
    return articles;
  });
</script>

<svelte:head>
  <title>{sectionNames[data.section] ?? data.section} · ForgeKit</title>
  <meta name="description" content="Browse the ForgeKit {sectionNames[data.section] ?? data.section} collection." />
  <link rel="canonical" href={'https://leenusdarnal.github.io/ForgeKit/' + data.section + '/'} />
  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="ForgeKit" />
  <meta property="og:title" content={(sectionNames[data.section] ?? data.section) + ' · ForgeKit'} />
  <meta property="og:description" content="Browse the ForgeKit {sectionNames[data.section] ?? data.section} collection." />
  <meta property="og:url" content={'https://leenusdarnal.github.io/ForgeKit/' + data.section + '/'} />
  <meta name="twitter:title" content={(sectionNames[data.section] ?? data.section) + ' · ForgeKit'} />
  <meta name="twitter:description" content="Browse the ForgeKit {sectionNames[data.section] ?? data.section} collection." />
</svelte:head>

<main class="mx-auto w-full max-w-6xl px-6 py-14 sm:px-10">
  <div class="mb-10 max-w-2xl motion-enter">
    <a href={resolve('')} class="text-sm font-medium text-muted transition hover:text-brand">ForgeKit / Home</a>
    <p class="mt-8 text-xs font-semibold uppercase tracking-[0.18em] text-brand">Explore the library</p>
    <h1 class="mt-3 text-4xl font-semibold tracking-tight text-ink sm:text-5xl">
      {sectionNames[data.section] ?? data.section}
    </h1>
    <p class="mt-4 text-lg leading-8 text-muted">
      Find the right guide, skill or template for the next step in your project.
    </p>
  </div>

  <section aria-label="Filter the collection" class="mb-7 rounded-2xl border border-line bg-paper-raised p-4 sm:p-5">
    <div class="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <label class="flex min-w-0 flex-1 items-center gap-3 rounded-xl border border-line bg-paper px-3.5 py-3">
        <span aria-hidden="true" class="text-lg text-brand">⌕</span>
        <span class="sr-only">Search this collection</span>
        <input
          bind:value={query}
          class="min-w-0 flex-1 bg-transparent text-sm text-ink outline-none placeholder:text-muted"
          placeholder="Search titles, topics and content…"
          type="search"
        />
        {#if query}
          <button
            type="button"
            class="inline-flex min-h-11 min-w-11 items-center justify-center rounded-lg px-3 text-xs font-semibold text-muted transition hover:bg-brand-soft hover:text-brand"
            aria-label="Clear search"
            onclick={() => (query = '')}
          >Clear</button>
        {/if}
      </label>
      <div class="flex shrink-0 items-center gap-3">
        <p class="text-xs tabular-nums text-muted" aria-live="polite">
          Showing {filteredArticles.length} of {data.articles.length} {data.articles.length === 1 ? 'resource' : 'resources'}
        </p>
        {#if query.trim() || selectedStage !== 'All'}
          <button
            type="button"
            class="inline-flex min-h-11 items-center justify-center rounded-lg border border-line px-3 text-xs font-semibold text-muted transition hover:border-brand/40 hover:text-brand"
            onclick={() => {
              query = '';
              selectedStage = 'All';
            }}
          >Clear all</button>
        {/if}
      </div>
    </div>

    {#if stages.length > 0}
      <fieldset class="mt-4 min-w-0 border-0 p-0">
        <legend class="mb-2 text-[10px] font-bold uppercase tracking-wide text-muted">Project stage</legend>
        <div class="flex flex-wrap items-center gap-2">
          <button
            type="button"
            class="filter-chip"
            class:filter-chip-active={selectedStage === 'All'}
            aria-pressed={selectedStage === 'All'}
            onclick={() => (selectedStage = 'All')}
          >All</button>
          {#each stages as stage}
            <button
              type="button"
              class="filter-chip"
              class:filter-chip-active={selectedStage === stage}
              aria-pressed={selectedStage === stage}
              onclick={() => (selectedStage = stage)}
            >{stage}</button>
          {/each}
        </div>
      </fieldset>
    {/if}

    <div class="mt-4 flex flex-wrap items-center justify-end gap-2 border-t border-line pt-4">
      <label class="flex min-h-11 items-center gap-2 text-xs font-medium text-muted">
        <span>Sort by</span>
        <select
          aria-label="Sort resources"
          bind:value={sortOrder}
          class="min-h-11 min-w-[11rem] rounded-xl border border-line bg-paper px-3 text-xs font-semibold text-ink outline-none transition hover:border-brand/40 focus:border-brand"
        >
          <option value="recommended">Recommended</option>
          <option value="title">Title: A to Z</option>
          <option value="shortest">Shortest read</option>
          <option value="longest">Longest read</option>
        </select>
      </label>
    </div>
  </section>

  {#if sortedArticles.length > 0}
    <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {#each sortedArticles as article}
        <a
          href={resolve(article.section + '/' + article.slug + '/')}
          class="group rounded-2xl border border-line bg-paper-raised p-6 shadow-sm transition duration-200 hover:-translate-y-1 hover:border-brand/35 hover:shadow-lg hover:shadow-brand/5"
        >
          <div class="mb-5 flex items-center justify-between">
            <span class="rounded-full bg-brand-soft px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide text-brand">{article.section}</span>
            <span aria-hidden="true" class="text-lg text-muted transition duration-200 group-hover:translate-x-1 group-hover:text-brand">↗</span>
          </div>
          <h2 class="text-lg font-semibold tracking-tight text-ink transition group-hover:text-brand">{article.title}</h2>
          <p class="mt-3 text-sm leading-6 text-muted">{article.summary}</p>
          <div class="mt-6 flex flex-wrap items-center justify-between gap-2">
            {#if article.journeyStage}
              <span class="rounded-full border border-line px-2.5 py-1 text-[10px] font-semibold text-muted">{article.journeyStage}</span>
            {:else}
              <span></span>
            {/if}
            <span class="text-xs font-medium text-muted">{article.readingMinutes} min read</span>
          </div>
        </a>
      {/each}
    </div>
  {:else}
    <div class="rounded-2xl border border-dashed border-line bg-paper-raised px-6 py-14 text-center">
      <p class="text-base font-semibold text-ink">
        {#if query.trim()}
          No resources match “{query.trim()}”.
        {:else}
          No resources are available for this project stage yet.
        {/if}
      </p>
      <p class="mt-2 text-sm text-muted">Adjust your search or clear the active filters to see more resources.</p>
      <button
        type="button"
        class="mt-5 min-h-11 rounded-lg border border-line px-4 py-2 text-xs font-semibold text-ink transition hover:border-brand/40 hover:text-brand"
        onclick={() => {
          query = '';
          selectedStage = 'All';
        }}
      >Clear filters</button>
    </div>
  {/if}
</main>
