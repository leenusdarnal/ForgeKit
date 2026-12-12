<script lang="ts">
  import { base } from '$app/paths';
  import type { PageData } from './$types';

  let { data }: { data: PageData } = $props();
</script>

<svelte:head>
  <title>{data.article.title} · ForgeKit</title>
  <meta name="description" content={data.article.summary} />
</svelte:head>

<main class="mx-auto grid w-full max-w-7xl gap-12 px-6 py-12 sm:px-10 lg:grid-cols-[minmax(0,1fr)_15rem] lg:gap-16">
  <article class="min-w-0 motion-enter">
    <nav aria-label="Breadcrumb" class="mb-10 flex flex-wrap items-center gap-2 text-sm text-muted">
      <a href={base + '/'} class="transition hover:text-brand">Home</a>
      <span aria-hidden="true">/</span>
      <a href={base + '/' + data.article.section + '/'} class="transition hover:text-brand">{data.article.section}</a>
      <span aria-hidden="true">/</span>
      <span class="text-ink">{data.article.title}</span>
    </nav>

    <header class="mb-10 border-b border-line pb-9">
      {#if data.article.journeyStage}
        <span class="rounded-full bg-brand-soft px-3 py-1 text-xs font-semibold text-brand">{data.article.journeyStage}</span>
      {/if}
      <h1 class="mt-5 text-4xl font-semibold tracking-tight text-ink sm:text-5xl">{data.article.title}</h1>
      <p class="mt-5 max-w-3xl text-lg leading-8 text-muted">{data.article.summary}</p>
      <div class="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-medium text-muted">
        <span>{data.article.readingMinutes} min read</span>
        <a
          href={'https://github.com/leenusdarnal/ForgeKit/blob/main/' + data.article.sourcePath}
          target="_blank"
          rel="noreferrer"
          class="transition hover:text-brand"
        >View source on GitHub ↗</a>
      </div>
    </header>

    <div class="article-content max-w-none" data-article-content>
      {@html data.article.html}
    </div>

    {#if data.relatedArticles.length > 0}
      <section aria-labelledby="related-heading" class="mt-16 border-t border-line pt-10">
        <p class="text-xs font-semibold uppercase tracking-[0.16em] text-brand">Continue exploring</p>
        <h2 id="related-heading" class="mt-2 text-2xl font-semibold tracking-tight text-ink">Related reading</h2>
        <div class="mt-5 grid gap-3 sm:grid-cols-2">
          {#each data.relatedArticles as related}
            <a href={base + '/' + related.section + '/' + related.slug + '/'} class="group rounded-xl border border-line bg-white/80 p-4 transition hover:border-brand/40 hover:shadow-md">
              <span class="text-sm font-semibold text-ink transition group-hover:text-brand">{related.title}</span>
              <span class="mt-1 block text-sm leading-6 text-muted">{related.summary}</span>
            </a>
          {/each}
        </div>
      </section>
    {/if}
  </article>

  <aside class="hidden lg:block">
    <div class="sticky top-8 space-y-6">
      <div class="rounded-2xl border border-line bg-white/75 p-5">
        <p class="text-xs font-semibold uppercase tracking-wide text-muted">In this guide</p>
        <ol class="mt-4 space-y-3">
          {#each data.article.headings.filter((heading) => heading.depth > 1) as heading}
            <li class="text-sm leading-5 text-muted transition hover:text-brand" style={'padding-left:' + ((heading.depth - 2) * 0.65) + 'rem'}>
              <a href={'#' + heading.id}>{heading.text}</a>
            </li>
          {/each}
        </ol>
      </div>
      <a href={base + '/get-started/'} class="block rounded-2xl bg-ink p-5 text-white transition hover:-translate-y-0.5 hover:shadow-lg">
        <span class="text-xs font-semibold uppercase tracking-wide text-white/60">Next step</span>
        <span class="mt-2 block text-lg font-semibold">Start a project</span>
        <span class="mt-2 block text-sm leading-6 text-white/70">Follow the quick-start path through ForgeKit.</span>
        <span class="mt-4 inline-block text-sm font-semibold">Get started →</span>
      </a>
    </div>
  </aside>
</main>
