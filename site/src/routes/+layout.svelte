<script lang="ts">
  import '../app.css';

  let { children } = $props();
</script>

<svelte:head>
  <title>ForgeKit — Build software properly with AI agents</title>
  <meta
    name="description"
    content="A practical, technology-neutral guide to starting, building, verifying and maintaining software with AI agents."
  />
</svelte:head>

{@render children()}
