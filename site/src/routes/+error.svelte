<script lang="ts">
  import { resolve } from '$app/paths';
  import { page } from '$app/state';
</script>

<svelte:head>
  <title>{page.status === 404 ? 'Page not found' : 'Something went wrong'} · ForgeKit</title>
</svelte:head>

<main
  id="main-content"
  class="mx-auto flex min-h-[70vh] max-w-3xl flex-col justify-center px-6 py-20 text-center"
>
  <p class="text-sm font-semibold uppercase tracking-[0.18em] text-brand">{page.status}</p>
  <h1 class="mt-4 text-4xl font-semibold tracking-tight text-ink">
    {page.status === 404 ? 'This page is not here.' : 'Something went wrong.'}
  </h1>
  <p class="mt-4 text-muted">
    {page.status === 404
      ? 'The page may have moved, or the address may be incorrect. Try one of these starting points.'
      : 'The page could not be displayed. You can return to ForgeKit or browse the documentation.'}
  </p>

  <nav aria-label="Helpful pages" class="mx-auto mt-8 flex max-w-xl flex-wrap justify-center gap-3">
    <a
      href={resolve('')}
      class="inline-flex min-h-11 items-center rounded-xl bg-brand px-5 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-brand/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
    >
      Home
    </a>
    <a
      href={resolve('get-started/')}
      class="inline-flex min-h-11 items-center rounded-xl border border-line bg-paper-raised px-5 py-3 text-sm font-semibold text-ink transition hover:border-brand/50 hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
    >
      Get started
    </a>
    <a
      href={resolve('guides/')}
      class="inline-flex min-h-11 items-center rounded-xl border border-line bg-paper-raised px-5 py-3 text-sm font-semibold text-ink transition hover:border-brand/50 hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
    >
      Browse guides
    </a>
    <a
      href={resolve('templates/')}
      class="inline-flex min-h-11 items-center rounded-xl border border-line bg-paper-raised px-5 py-3 text-sm font-semibold text-ink transition hover:border-brand/50 hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
    >
      Explore templates
    </a>
  </nav>
</main>
