<script lang="ts">
  import { resolve } from '$app/paths';
  import { page } from '$app/state';
</script>

<svelte:head>
  <title>{page.status === 404 ? 'Page not found' : 'Something went wrong'} · ForgeKit</title>
</svelte:head>

<main class="mx-auto flex min-h-[70vh] max-w-3xl flex-col justify-center px-6 py-20 text-center">
  <p class="text-sm font-semibold uppercase tracking-[0.18em] text-brand">{page.status}</p>
  <h1 class="mt-4 text-4xl font-semibold tracking-tight text-ink">{page.status === 404 ? 'This page is not here.' : 'Something went wrong.'}</h1>
  <p class="mt-4 text-muted">The page may have moved, or the address may be incorrect.</p>
  <a href={resolve('')} class="mx-auto mt-8 inline-flex rounded-xl bg-brand px-5 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-brand/90">Return to ForgeKit</a>
</main>
