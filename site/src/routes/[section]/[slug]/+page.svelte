<script lang="ts">
  import { onMount } from 'svelte';
  import { resolve } from '$app/paths';
  import type { PageData } from './$types';

  let { data }: { data: PageData } = $props();
  let templateCopyStatus = $state('');
  let activeHeadingId = $state('');
  let desktopToc = $state<HTMLElement>();
  let readingProgress = $state(0);
  let showBackToTop = $state(false);

  const tocHeadings = $derived(data.article.headings.filter((heading) => heading.depth > 1));
  // Canonical URLs always point to the published GitHub Pages location.
  const canonicalUrl = $derived(
    new URL(
      data.article.section + '/' + data.article.slug + '/',
      'https://leenusdarnal.github.io/ForgeKit/'
    ).href
  );

  onMount(() => {
    const article = document.querySelector<HTMLElement>('[data-article-shell]');
    if (!article) return;

    const articleHeadings = Array.from(
      article.querySelectorAll<HTMLElement>('[data-article-content] h2[id], [data-article-content] h3[id], [data-article-content] h4[id], [data-article-content] h5[id], [data-article-content] h6[id]')
    );
    let animationFrame = 0;
    let headingObserver: IntersectionObserver | undefined;
    let articleResizeObserver: ResizeObserver | undefined;

    const updateReadingState = () => {
      if (animationFrame) return;

      animationFrame = window.requestAnimationFrame(() => {
        animationFrame = 0;
        const bounds = article.getBoundingClientRect();
        const articleTop = window.scrollY + bounds.top;
        const scrollableDistance = bounds.height - window.innerHeight;
        const distanceScrolled = window.scrollY - articleTop;
        const progress = scrollableDistance > 0 ? (distanceScrolled / scrollableDistance) * 100 : 0;

        readingProgress = Math.round(Math.min(100, Math.max(0, progress)));
        showBackToTop = window.scrollY >= Math.max(480, window.innerHeight * 0.75);
      });
    };

    updateReadingState();
    window.addEventListener('scroll', updateReadingState, { passive: true });
    window.addEventListener('resize', updateReadingState);

    if ('ResizeObserver' in window) {
      articleResizeObserver = new ResizeObserver(updateReadingState);
      articleResizeObserver.observe(article);
    }

    if (articleHeadings.length > 0) {
      activeHeadingId = articleHeadings[0].id;

      if ('IntersectionObserver' in window) {
        headingObserver = new IntersectionObserver(
          (entries) => {
            const visible = entries
              .filter((entry) => entry.isIntersecting)
              .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
            if (visible[0]) {
              const headingId = (visible[0].target as HTMLElement).id;
              activeHeadingId = headingId;
              keepActiveTocLinkVisible(headingId);
            }
          },
          { rootMargin: '-12% 0px -72% 0px', threshold: 0 }
        );

        articleHeadings.forEach((heading) => headingObserver?.observe(heading));
      }
    }

    return () => {
      window.removeEventListener('scroll', updateReadingState);
      window.removeEventListener('resize', updateReadingState);
      articleResizeObserver?.disconnect();
      if (animationFrame) window.cancelAnimationFrame(animationFrame);
      headingObserver?.disconnect();
    };
  });

  function keepActiveTocLinkVisible(headingId: string) {
    const container = desktopToc;
    if (!container) return;

    const activeLink = Array.from(container.querySelectorAll<HTMLAnchorElement>('a[href^="#"]'))
      .find((link) => link.getAttribute('href') === '#' + headingId);
    if (!activeLink) return;

    const containerBounds = container.getBoundingClientRect();
    const linkBounds = activeLink.getBoundingClientRect();

    if (linkBounds.top < containerBounds.top) {
      container.scrollTop -= containerBounds.top - linkBounds.top + 8;
    } else if (linkBounds.bottom > containerBounds.bottom) {
      container.scrollTop += linkBounds.bottom - containerBounds.bottom + 8;
    }
  }

  function backToTop() {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
  }

  async function copyTemplateSource() {
    try {
      if (!navigator.clipboard?.writeText) throw new Error('Clipboard API unavailable');
      await navigator.clipboard.writeText(data.article.markdown);
      templateCopyStatus = 'Template copied';
    } catch {
      templateCopyStatus = 'Copy failed';
    }
  }
</script>

<svelte:head>
  <title>{data.article.title} · ForgeKit</title>
  <meta name="description" content={data.article.summary} />
  <link rel="canonical" href={canonicalUrl} />
  <meta property="og:type" content="article" />
  <meta property="og:site_name" content="ForgeKit" />
  <meta property="og:title" content={data.article.title + ' · ForgeKit'} />
  <meta property="og:description" content={data.article.summary} />
  <meta property="og:url" content={canonicalUrl} />
  <meta name="twitter:card" content="summary" />
  <meta name="twitter:title" content={data.article.title + ' · ForgeKit'} />
  <meta name="twitter:description" content={data.article.summary} />
</svelte:head>

<div
  class="article-reading-progress"
  role="progressbar"
  aria-label="Article reading progress"
  aria-valuemin="0"
  aria-valuemax="100"
  aria-valuenow={readingProgress}
  aria-valuetext={readingProgress + '% read'}
>
  <span style={`transform: scaleX(${readingProgress / 100})`}></span>
</div>
{#if showBackToTop}
  <button type="button" class="article-back-to-top" onclick={backToTop} aria-label="Back to top" title="Back to top">
    <span aria-hidden="true">↑</span>
  </button>
{/if}


<main class="mx-auto grid w-full max-w-7xl gap-12 px-6 py-12 sm:px-10 lg:grid-cols-[minmax(0,1fr)_15rem] lg:gap-16">
  <article class="min-w-0 motion-enter" data-article-shell>
    <nav aria-label="Breadcrumb" class="mb-10 flex flex-wrap items-center gap-2 text-sm text-muted">
      <a href={resolve('')} class="transition hover:text-brand">Home</a>
      <span aria-hidden="true">/</span>
      <a href={resolve(data.article.section + '/')} class="transition hover:text-brand">{data.article.section}</a>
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
        <a href={'https://github.com/leenusdarnal/ForgeKit/blob/main/' + data.article.sourcePath} target="_blank" rel="noreferrer" class="transition hover:text-brand">View source on GitHub ↗</a>
        {#if data.article.section === 'templates'}
          <button type="button" class="font-semibold text-brand transition hover:underline" onclick={() => void copyTemplateSource()} aria-describedby="template-copy-status">Copy template</button>
          <span id="template-copy-status" class="sr-only" role="status" aria-live="polite">{templateCopyStatus}</span>
        {/if}
      </div>
    </header>

    {#if tocHeadings.length > 0}
      <details class="mobile-toc mb-8 rounded-xl border border-line bg-paper-raised p-4 lg:hidden">
        <summary class="flex min-h-11 cursor-pointer list-none items-center justify-between gap-3 text-sm font-semibold text-ink">
          <span>On this page</span>
          <span class="max-w-[65%] truncate text-right text-xs font-medium text-brand">{tocHeadings.find((heading) => heading.id === activeHeadingId)?.text ?? tocHeadings[0].text}</span>
        </summary>
        <nav aria-label="On this page" class="mobile-toc-links mt-3 border-t border-line pt-3">
          <ol class="grid gap-1">
            {#each tocHeadings as heading}
              <li style={'padding-left:' + ((heading.depth - 2) * 0.7) + 'rem'}>
                <a
                  href={'#' + heading.id}
                  aria-current={activeHeadingId === heading.id ? 'location' : undefined}
                  class:toc-link-active={activeHeadingId === heading.id}
                  class="flex min-h-11 items-center rounded-lg px-3 py-2 text-sm text-muted transition hover:bg-paper hover:text-brand"
                >{heading.text}</a>
              </li>
            {/each}
          </ol>
        </nav>
      </details>
    {/if}

    <div class="article-content max-w-none" data-article-content>
      {@html data.article.html}
    </div>

    <section aria-labelledby="guide-feedback-heading" class="mt-14 rounded-2xl border border-line bg-paper-raised p-6 sm:p-7">
      <div class="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div class="max-w-2xl">
          <p class="text-xs font-bold uppercase tracking-[0.16em] text-brand">Help improve ForgeKit</p>
          <h2 id="guide-feedback-heading" class="mt-2 text-xl font-semibold tracking-tight text-ink">Was this guide useful?</h2>
          <p class="mt-2 text-sm leading-6 text-muted">Report an unclear step, missing example, outdated detail or a useful improvement. Feedback is reviewed before guidance changes; one project’s preference will not become a universal rule.</p>
        </div>
        <a
          href={'https://github.com/leenusdarnal/ForgeKit/issues/new?template=documentation-feedback.yml&title=' + encodeURIComponent('Feedback: ' + data.article.title)}
          target="_blank"
          rel="noreferrer"
          class="inline-flex min-h-11 shrink-0 items-center justify-center rounded-xl bg-brand px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-brand/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
        >Give feedback <span aria-hidden="true" class="ml-2">↗</span></a>
      </div>
    </section>

    {#if data.relatedArticles.length > 0}
      <section aria-labelledby="related-heading" class="mt-16 border-t border-line pt-10">
        <p class="text-xs font-semibold uppercase tracking-[0.16em] text-brand">Continue exploring</p>
        <h2 id="related-heading" class="mt-2 text-2xl font-semibold tracking-tight text-ink">Related reading</h2>
        <div class="mt-5 grid gap-3 sm:grid-cols-2">
          {#each data.relatedArticles as related}
            <a href={resolve(related.section + '/' + related.slug + '/')} class="group rounded-xl border border-line bg-white/80 p-4 transition hover:border-brand/40 hover:shadow-md">
              <span class="text-sm font-semibold text-ink transition group-hover:text-brand">{related.title}</span>
              <span class="mt-1 block text-sm leading-6 text-muted">{related.summary}</span>
            </a>
          {/each}
        </div>
      </section>
    {/if}

    {#if data.previousArticle || data.nextArticle}
      <nav aria-label="Previous and next articles" class="mt-14 grid gap-3 border-t border-line pt-8 sm:grid-cols-2">
        {#if data.previousArticle}
          <a href={resolve(data.previousArticle.section + '/' + data.previousArticle.slug + '/')} class="group rounded-xl border border-line bg-paper-raised p-4 transition hover:border-brand/40 hover:shadow-md">
            <span class="text-[10px] font-bold uppercase tracking-wide text-muted">← Previous</span>
            <span class="mt-2 block text-sm font-semibold text-ink transition group-hover:text-brand">{data.previousArticle.title}</span>
            <span class="mt-1 block text-xs leading-5 text-muted">{data.previousArticle.summary}</span>
          </a>
        {/if}
        {#if data.nextArticle}
          <a href={resolve(data.nextArticle.section + '/' + data.nextArticle.slug + '/')} class="group rounded-xl border border-line bg-paper-raised p-4 text-left transition hover:border-brand/40 hover:shadow-md sm:col-start-2">
            <span class="text-[10px] font-bold uppercase tracking-wide text-muted">Next →</span>
            <span class="mt-2 block text-sm font-semibold text-ink transition group-hover:text-brand">{data.nextArticle.title}</span>
            <span class="mt-1 block text-xs leading-5 text-muted">{data.nextArticle.summary}</span>
          </a>
        {/if}
      </nav>
    {/if}
  </article>

  <aside class="hidden lg:block">
    <div class="article-sidebar">
      {#if tocHeadings.length > 0}
        <nav bind:this={desktopToc} aria-label="On this page" class="article-sidebar-toc rounded-2xl border border-line bg-white/75 p-5">
          <p class="text-xs font-semibold uppercase tracking-wide text-muted">In this guide</p>
          <ol class="mt-4 space-y-2">
            {#each tocHeadings as heading}
              <li class="text-sm leading-5 transition" style={'padding-left:' + ((heading.depth - 2) * 0.65) + 'rem'}>
                <a
                  href={'#' + heading.id}
                  aria-current={activeHeadingId === heading.id ? 'location' : undefined}
                  class:toc-link-active={activeHeadingId === heading.id}
                  class="block rounded-md px-2 py-1.5 text-muted transition hover:text-brand"
                >{heading.text}</a>
              </li>
            {/each}
          </ol>
        </nav>
      {/if}
      {#if data.nextArticle}
        <a href={resolve(data.nextArticle.section + '/' + data.nextArticle.slug + '/')} class="article-sidebar-next block rounded-2xl bg-ink p-5 text-white transition hover:-translate-y-0.5 hover:shadow-lg">
          <span class="text-xs font-semibold uppercase tracking-wide text-white/60">Next step</span>
          <span class="mt-2 block text-lg font-semibold">{data.nextArticle.title}</span>
          <span class="mt-2 block text-sm leading-6 text-white/70">{data.nextArticle.summary}</span>
          <span class="mt-4 inline-block text-sm font-semibold">Continue reading →</span>
        </a>
      {:else if data.relatedArticles.length > 0}
        <a href={resolve(data.relatedArticles[0].section + '/' + data.relatedArticles[0].slug + '/')} class="article-sidebar-next block rounded-2xl bg-ink p-5 text-white transition hover:-translate-y-0.5 hover:shadow-lg">
          <span class="text-xs font-semibold uppercase tracking-wide text-white/60">Next step</span>
          <span class="mt-2 block text-lg font-semibold">{data.relatedArticles[0].title}</span>
          <span class="mt-2 block text-sm leading-6 text-white/70">{data.relatedArticles[0].summary}</span>
          <span class="mt-4 inline-block text-sm font-semibold">Continue reading →</span>
        </a>
      {:else}
        <a href={resolve('get-started/')} class="article-sidebar-next block rounded-2xl bg-ink p-5 text-white transition hover:-translate-y-0.5 hover:shadow-lg">
          <span class="text-xs font-semibold uppercase tracking-wide text-white/60">Next step</span>
          <span class="mt-2 block text-lg font-semibold">Start a project</span>
          <span class="mt-2 block text-sm leading-6 text-white/70">Follow the quick-start path through ForgeKit.</span>
          <span class="mt-4 inline-block text-sm font-semibold">Get started →</span>
        </a>
      {/if}
    </div>
  </aside>
</main>
