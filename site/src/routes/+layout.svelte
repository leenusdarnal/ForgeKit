<script lang="ts">
  import { onMount, tick } from 'svelte';
  import { afterNavigate, goto } from '$app/navigation';
  import { resolve } from '$app/paths';
  import { page } from '$app/state';
  import { fade, fly } from 'svelte/transition';
  import { prefersReducedMotion } from 'svelte/motion';
  import {
    DEFAULT_READING_PREFERENCES,
    getReadingCssProperties,
    parseReadingPreferences,
    resolveTheme,
    type ReadingPreferences
  } from '../lib/preferences/reading';
  import { highlightMatches, searchDocuments, type SearchResult } from '../lib/search/search';
  import type { SearchDocument } from '../lib/server/content';
  import '../app.css';

  let { children } = $props();

  const preferenceStorageKey = 'forgekit-reader-preferences';
  let preferences = $state<ReadingPreferences>({ ...DEFAULT_READING_PREFERENCES });
  let preferencesReady = $state(false);
  let systemPrefersDark = $state(false);
  let mobileNavOpen = $state(false);
  let restoreMobileFocus = false;
  let routeAnnouncement = $state('');
  let searchShortcut = $state('Ctrl K');

  let mobileDrawer = $state<HTMLElement>();
  let mobileNavTrigger: HTMLButtonElement;
  let searchDialog: HTMLDialogElement;
  let searchReturnFocus: HTMLElement | null = null;
  let preferencesDialog: HTMLDialogElement;
  let preferencesReturnFocus: HTMLElement | null = null;
  let searchInput: HTMLInputElement;
  let searchIndex = $state<SearchDocument[]>([]);
  let searchQuery = $state('');
  let selectedResult = $state(0);
  let searchLoaded = $state(false);
  let searchLoading = $state(false);
  let searchError = $state(false);

  const searchResults = $derived(searchDocuments(searchIndex, searchQuery, 8));
  const motionDuration = $derived(prefersReducedMotion.current ? 0 : 180);
  const activeSection = $derived(
    ['guides', 'skills', 'templates', 'examples', 'about'].find((section) =>
      page.url.pathname.startsWith(resolve(section + '/'))
    ) ?? ''
  );

  function enhanceCodeBlocks() {
    const blocks = document.querySelectorAll<HTMLPreElement>('.article-content pre');
    for (const block of blocks) {
      if (block.dataset.copyEnhanced === 'true') continue;
      const code = block.querySelector('code');
      if (!code) continue;

      const language = code.className.match(/language-([\w+#.-]+)/)?.[1] ?? 'code';
      const label = document.createElement('span');
      label.className = 'code-language-label';
      label.textContent = language.toUpperCase();
      label.setAttribute('aria-hidden', 'true');

      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'code-copy-button';
      button.textContent = 'Copy';
      button.setAttribute('aria-label', 'Copy code block');
      button.setAttribute('aria-live', 'polite');
      button.addEventListener('click', async () => {
        try {
          if (!navigator.clipboard?.writeText) throw new Error('Clipboard API unavailable');
          await navigator.clipboard.writeText(code.textContent ?? '');
          button.textContent = 'Copied';
          button.setAttribute('aria-label', 'Code copied');
        } catch {
          button.textContent = 'Copy failed';
          button.setAttribute('aria-label', 'Copy failed');
        }
        window.setTimeout(() => {
          button.textContent = 'Copy';
          button.setAttribute('aria-label', 'Copy code block');
        }, 1600);
      });

      const wrapButton = document.createElement('button');
      wrapButton.type = 'button';
      wrapButton.className = 'code-wrap-button';
      wrapButton.textContent = 'Wrap';
      wrapButton.setAttribute('aria-label', 'Wrap code lines');
      wrapButton.setAttribute('aria-pressed', 'false');
      wrapButton.addEventListener('click', () => {
        const wrapped = block.classList.toggle('code-wrap');
        wrapButton.textContent = wrapped ? 'Wrapped' : 'Wrap';
        wrapButton.setAttribute('aria-pressed', String(wrapped));
      });

      const actions = document.createElement('span');
      actions.className = 'code-toolbar-actions';
      actions.append(wrapButton, button);

      block.classList.add('code-block');
      block.insertBefore(actions, block.firstChild);
      block.insertBefore(label, actions);
      block.dataset.copyEnhanced = 'true';
    }
  }

  afterNavigate(() => {
    void tick().then(() => {
      enhanceCodeBlocks();
      const pageHeading = document.querySelector<HTMLElement>('#main-content h1');
      if (pageHeading && !page.url.hash) {
        pageHeading.setAttribute('tabindex', '-1');
        pageHeading.focus({ preventScroll: true });
      }
      routeAnnouncement = pageHeading?.textContent?.trim() || document.title;
    });
  });

  $effect(() => {
    if (mobileNavOpen) {
      restoreMobileFocus = true;
      void tick().then(() => mobileDrawer?.querySelector<HTMLElement>('button, a[href]')?.focus());
    } else if (restoreMobileFocus) {
      restoreMobileFocus = false;
      mobileNavTrigger?.focus();
    }
  });

  onMount(() => {
    void tick().then(() => {
      enhanceCodeBlocks();
      routeAnnouncement = document.querySelector('main h1')?.textContent?.trim() || document.title;
    });
    try {
      preferences = parseReadingPreferences(localStorage.getItem(preferenceStorageKey));
    } catch {
      preferences = { ...DEFAULT_READING_PREFERENCES };
    }

    searchShortcut = /mac|iphone|ipad|ipod/i.test(navigator.platform) ? '⌘ K' : 'Ctrl K';

    const media = window.matchMedia('(prefers-color-scheme: dark)');
    systemPrefersDark = media.matches;
    const updateSystemTheme = (event: MediaQueryListEvent) => {
      systemPrefersDark = event.matches;
    };
    media.addEventListener('change', updateSystemTheme);
    preferencesReady = true;
    document.documentElement.dataset.forgekitReady = 'true';

    const handleGlobalKeydown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && (event.key.toLowerCase() === 'k' || event.code === 'KeyK')) {
        event.preventDefault();
        void openSearch();
      }

      if (event.key === 'Escape' && mobileNavOpen) {
        mobileNavOpen = false;
      }
    };

    window.addEventListener('keydown', handleGlobalKeydown, true);
    return () => {
      media.removeEventListener('change', updateSystemTheme);
      window.removeEventListener('keydown', handleGlobalKeydown, true);
    };
  });

  $effect(() => {
    if (!preferencesReady) return;

    const css = getReadingCssProperties(preferences);
    document.documentElement.style.setProperty('--reader-font-size', css.fontSize);
    document.documentElement.style.setProperty('--reader-line-height', css.lineHeight);
    document.documentElement.style.setProperty('--reader-content-width', css.contentWidth);
    document.documentElement.dataset.theme = resolveTheme(preferences.theme, systemPrefersDark);

    try {
      localStorage.setItem(preferenceStorageKey, JSON.stringify(preferences));
    } catch {
      // Reading controls remain usable when browser storage is unavailable.
    }
  });

  async function openSearch() {
    if (!searchDialog?.open) {
      const active = document.activeElement;
      searchReturnFocus = active instanceof HTMLElement && !mobileDrawer?.contains(active)
        ? active
        : mobileNavTrigger;
    }
    mobileNavOpen = false;
    if (!searchDialog?.open) searchDialog.showModal();
    await tick();
    searchInput?.focus();

    await loadSearchIndex();
  }

  async function loadSearchIndex() {
    if (searchLoaded || searchLoading) return;
    searchLoading = true;
    searchError = false;
    try {
      const response = await fetch(resolve('search-index.json'));
      if (!response.ok) throw new Error('Search index request failed');
      searchIndex = (await response.json()) as SearchDocument[];
      searchLoaded = true;
    } catch {
      searchError = true;
    } finally {
      searchLoading = false;
    }
  }

  async function retrySearch() {
    await loadSearchIndex();
    if (searchLoaded) searchInput?.focus();
  }

  function closeSearch() {
    if (searchDialog?.open) searchDialog.close();
    searchQuery = '';
    selectedResult = 0;
  }

  function onSearchClose() {
    searchQuery = '';
    selectedResult = 0;
    const returnTarget = searchReturnFocus;
    searchReturnFocus = null;
    if (returnTarget?.isConnected) returnTarget.focus();
  }

  function moveSearchSelection(direction: 1 | -1) {
    selectedResult = (selectedResult + direction + searchResults.length) % searchResults.length;
    void tick().then(() => {
      document.getElementById('search-option-' + selectedResult)?.scrollIntoView({ block: 'nearest' });
    });
  }

  function handleSearchKeydown(event: KeyboardEvent) {
    if (event.key === 'ArrowDown' && searchResults.length > 0) {
      event.preventDefault();
      moveSearchSelection(1);
    } else if (event.key === 'ArrowUp' && searchResults.length > 0) {
      event.preventDefault();
      moveSearchSelection(-1);
    } else if (event.key === 'Enter' && searchResults[selectedResult]) {
      event.preventDefault();
      chooseResult(searchResults[selectedResult]);
    }
  }

  function chooseResult(result: SearchResult) {
    closeSearch();
    void goto(resolve(result.href.replace(/^\/+/, '')));
  }

  function openPreferences() {
    if (!preferencesDialog?.open) {
      const active = document.activeElement;
      preferencesReturnFocus = active instanceof HTMLElement && !mobileDrawer?.contains(active)
        ? active
        : mobileNavTrigger;
      preferencesDialog.showModal();
    }
    mobileNavOpen = false;
  }

  function closePreferences() {
    if (preferencesDialog?.open) preferencesDialog.close();
  }

  function onPreferencesClose() {
    const returnTarget = preferencesReturnFocus;
    preferencesReturnFocus = null;
    if (returnTarget?.isConnected) returnTarget.focus();
  }

  function resetPreferences() {
    preferences = { ...DEFAULT_READING_PREFERENCES };
  }

  function handleMobileDrawerKeydown(event: KeyboardEvent) {
    if (event.key === 'Escape') {
      event.preventDefault();
      mobileNavOpen = false;
      return;
    }

    if (event.key !== 'Tab' || !mobileDrawer) return;
    const focusable = Array.from(
      mobileDrawer.querySelectorAll<HTMLElement>('a[href], button:not([disabled])')
    );
    if (focusable.length === 0) {
      event.preventDefault();
      return;
    }

    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }

  function closeMobileNavigation() {
    mobileNavOpen = false;
  }
</script>

<svelte:head>
  <title>ForgeKit — Build software properly with AI agents</title>
  <meta name="theme-color" content="#f7f8fa" />
  <meta property="og:image" content={'https://leenusdarnal.github.io' + resolve('og-default.png')} />
  <meta property="og:image:alt" content="ForgeKit — a practical engineering playbook for building software properly with AI agents." />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:image" content={'https://leenusdarnal.github.io' + resolve('og-default.png')} />
</svelte:head>

<a href="#main-content" class="skip-link">Skip to content</a>

<header inert={mobileNavOpen} class="site-header sticky top-0 z-30 border-b border-line/80 bg-paper/85 backdrop-blur-xl">
  <div class="mx-auto flex h-16 w-full max-w-7xl items-center justify-between gap-4 px-5 sm:px-8">
    <a href={resolve('')} class="group inline-flex shrink-0 items-center gap-2.5 rounded-lg" >
      <span class="flex size-8 items-center justify-center rounded-xl bg-brand text-sm font-bold text-white shadow-sm shadow-brand/20 transition duration-200 group-hover:rotate-[-4deg]" aria-hidden="true">F</span>
      <span class="text-base font-semibold tracking-tight text-ink">ForgeKit</span>
    </a>

    <nav aria-label="Primary navigation" class="hidden items-center gap-1 lg:flex">
      <a class="site-nav-link" class:site-nav-link-active={activeSection === 'guides'} aria-current={activeSection === 'guides' ? 'page' : undefined} href={resolve('guides/')}>Guides</a>
      <a class="site-nav-link" class:site-nav-link-active={activeSection === 'skills'} aria-current={activeSection === 'skills' ? 'page' : undefined} href={resolve('skills/')}>Skills</a>
      <a class="site-nav-link" class:site-nav-link-active={activeSection === 'templates'} aria-current={activeSection === 'templates' ? 'page' : undefined} href={resolve('templates/')}>Templates</a>
      <a class="site-nav-link" class:site-nav-link-active={activeSection === 'examples'} aria-current={activeSection === 'examples' ? 'page' : undefined} href={resolve('examples/')}>Examples</a>
      <a class="site-nav-link" class:site-nav-link-active={activeSection === 'about'} aria-current={activeSection === 'about' ? 'page' : undefined} href={resolve('about/')}>About</a>
    </nav>

    <div class="flex shrink-0 items-center gap-2">
      <button
        type="button"
        class="search-trigger hidden min-h-11 min-w-40 items-center justify-between gap-4 rounded-xl border border-line bg-paper-raised px-3 py-2 text-left text-xs text-muted transition duration-200 hover:border-brand/40 hover:text-ink sm:flex"
        onclick={() => void openSearch()}
        
      >
        <span class="inline-flex items-center gap-2"><span aria-hidden="true">⌕</span> Search ForgeKit</span>
        <kbd aria-hidden="true" class="rounded-md border border-line bg-paper px-1.5 py-0.5 font-sans text-[10px]">{searchShortcut}</kbd>
      </button>
      <button
        type="button"
        class="icon-button"
        onclick={openPreferences}
        aria-label="Reading and appearance settings"
        title="Reading settings"
      ><span aria-hidden="true">Aa</span></button>
      <a
        href="https://github.com/leenusdarnal/ForgeKit"
        target="_blank"
        rel="noreferrer"
        class="hidden rounded-lg px-3 py-2 text-xs font-semibold text-muted transition hover:bg-paper-raised hover:text-ink sm:inline-flex"
      >GitHub ↗</a>
      <button
        type="button"
        class="icon-button lg:hidden"
        bind:this={mobileNavTrigger}
        onclick={() => (mobileNavOpen = !mobileNavOpen)}
        aria-label={mobileNavOpen ? 'Close navigation menu' : 'Open navigation menu'}
        aria-expanded={mobileNavOpen}
        aria-controls="mobile-navigation"
      ><span aria-hidden="true">{mobileNavOpen ? '✕' : '☰'}</span></button>
    </div>
  </div>
</header>

{#if mobileNavOpen}
  <div
    class="fixed inset-0 z-40 bg-ink/30 backdrop-blur-[2px] lg:hidden"
    aria-hidden="true"
    transition:fade={{ duration: motionDuration }}
    onclick={closeMobileNavigation}
  ></div>
  <div
    id="mobile-navigation"
    bind:this={mobileDrawer}
    role="dialog"
    aria-modal="true"
    tabindex="-1"
    aria-labelledby="mobile-navigation-title"
    onkeydown={handleMobileDrawerKeydown}
    class="fixed right-0 top-0 z-50 flex h-dvh w-[min(88vw,22rem)] flex-col border-l border-line bg-paper-raised p-6 shadow-2xl lg:hidden"
    transition:fly={{ x: prefersReducedMotion.current ? 0 : 28, duration: motionDuration }}
    aria-label="Mobile navigation"
  >
    <div class="flex items-center justify-between">
      <span id="mobile-navigation-title" class="text-base font-semibold text-ink">Explore ForgeKit</span>
      <button type="button" class="icon-button" onclick={closeMobileNavigation} aria-label="Close navigation menu"><span aria-hidden="true">✕</span></button>
    </div>
    <nav aria-label="Mobile navigation" class="mt-8 flex flex-col gap-2">
      <a class="mobile-nav-link" href={resolve('guides/')} aria-current={activeSection === 'guides' ? 'page' : undefined} onclick={closeMobileNavigation}>Guides <span>↗</span></a>
      <a class="mobile-nav-link" href={resolve('skills/')} aria-current={activeSection === 'skills' ? 'page' : undefined} onclick={closeMobileNavigation}>Skills <span>↗</span></a>
      <a class="mobile-nav-link" href={resolve('templates/')} aria-current={activeSection === 'templates' ? 'page' : undefined} onclick={closeMobileNavigation}>Templates <span>↗</span></a>
      <a class="mobile-nav-link" href={resolve('examples/')} aria-current={activeSection === 'examples' ? 'page' : undefined} onclick={closeMobileNavigation}>Examples <span>↗</span></a>
      <a class="mobile-nav-link" href={resolve('about/')} aria-current={activeSection === 'about' ? 'page' : undefined} onclick={closeMobileNavigation}>About <span>↗</span></a>
    </nav>
    <div class="mt-8 grid gap-2 border-t border-line pt-6">
      <button type="button" class="mobile-nav-action" onclick={() => void openSearch()}><span aria-hidden="true">⌕</span> <span>Search the library</span> <kbd aria-hidden="true">{searchShortcut}</kbd></button>
      <button type="button" class="mobile-nav-action" onclick={openPreferences}><span aria-hidden="true">Aa</span> <span>Reading settings</span></button>
      <a class="mobile-nav-action" href="https://github.com/leenusdarnal/ForgeKit" target="_blank" rel="noreferrer">↗ <span>View on GitHub</span></a>
    </div>
    <p class="mt-auto text-xs leading-5 text-muted">A technology-neutral guide for building software with AI agents.</p>
  </div>
{/if}

<div id="main-content" tabindex="-1" inert={mobileNavOpen}>
  {@render children()}
</div>
<p class="sr-only" role="status" aria-live="polite" aria-atomic="true">{routeAnnouncement}</p>

<footer inert={mobileNavOpen} class="border-t border-line bg-paper/70">
  <div class="mx-auto flex w-full max-w-7xl flex-col gap-4 px-6 py-8 text-sm text-muted sm:flex-row sm:items-center sm:justify-between sm:px-10">
    <p><span class="font-semibold text-ink">ForgeKit</span> · Build software properly, whatever your stack.</p>
    <div class="flex flex-wrap gap-x-5 gap-y-2">
      <a class="inline-flex min-h-11 items-center transition hover:text-brand" href={resolve('guides/')}>Guides</a>
      <a class="inline-flex min-h-11 items-center transition hover:text-brand" href={resolve('get-started/')}>Get started</a>
      <a class="inline-flex min-h-11 items-center transition hover:text-brand" href="https://github.com/leenusdarnal/ForgeKit" target="_blank" rel="noreferrer">Source ↗</a>
    </div>
  </div>
</footer>

<dialog
  bind:this={searchDialog}
  class="site-dialog search-dialog"
  aria-labelledby="search-title"
  onclose={onSearchClose}
  onclick={(event) => {
    if (event.target === searchDialog) closeSearch();
  }}
>
  <div class="border-b border-line p-4 sm:p-5">
    <div class="flex items-center justify-between gap-4">
      <label id="search-title" for="forgekit-search" class="text-sm font-semibold text-ink">Search the ForgeKit library</label>
      <button type="button" class="icon-button" onclick={closeSearch} aria-label="Close search">✕</button>
    </div>
    <div class="mt-3 flex items-center gap-3 rounded-xl border border-brand/35 bg-paper px-3.5 py-3 shadow-sm">
      <span aria-hidden="true" class="text-lg text-brand">⌕</span>
      <input
        id="forgekit-search"
        role="combobox"
        aria-autocomplete="list"
        aria-expanded={searchResults.length > 0}
        aria-busy={searchLoading}
        aria-controls={searchResults.length > 0 ? 'search-results' : undefined}
        aria-activedescendant={searchResults[selectedResult] ? 'search-option-' + selectedResult : undefined}
        bind:this={searchInput}
        bind:value={searchQuery}
        onkeydown={handleSearchKeydown}
        oninput={() => (selectedResult = 0)}
        class="min-w-0 flex-1 bg-transparent text-sm text-ink outline-none placeholder:text-muted"
        placeholder="Search guides, skills and templates…"
        autocomplete="off"
        spellcheck="false"
      />
      <kbd class="rounded-md border border-line bg-paper-raised px-1.5 py-0.5 text-[10px] text-muted">ESC</kbd>
    </div>
    <p class="mt-2 text-[11px] text-muted">Use ↑ ↓ to move, Enter to open. Search titles, headings and article text.</p>
  </div>
  {#if searchLoading}
    <div class="max-h-[min(55vh,26rem)] p-2" aria-live="polite">
      <p class="px-4 py-8 text-center text-sm text-muted">Loading the library…</p>
    </div>
  {:else if searchError}
    <div class="search-error-state max-h-[min(55vh,26rem)] p-5" role="status" aria-live="polite">
      <p class="text-center text-sm text-muted">Search could not load. Check your connection, then try again.</p>
      <button type="button" class="search-retry-button" onclick={() => void retrySearch()}>
        Try again
      </button>
    </div>
  {:else if searchQuery.trim() && searchResults.length === 0}
    <div class="max-h-[min(55vh,26rem)] p-5 text-center" role="status" aria-live="polite">
      <p class="text-sm font-semibold text-ink">No matches found</p>
      <p class="mt-1 text-xs text-muted">Try a shorter phrase or clear your search to browse all resources.</p>
      <button type="button" class="search-retry-button mt-4" onclick={() => { searchQuery = ''; searchInput?.focus(); }}>Clear search</button>
    </div>
  {:else if searchResults.length > 0}
    <div id="search-results" role="listbox" aria-label="ForgeKit search results" class="max-h-[min(55vh,26rem)] overflow-y-auto p-2">
      {#each searchResults as result, index}
        <button
          type="button"
          id={'search-option-' + index}
          role="option"
          class="search-result"
          class:search-result-active={index === selectedResult}
          aria-selected={index === selectedResult}
          onclick={() => chooseResult(result)}
          onmouseenter={() => (selectedResult = index)}
        >
          <span class="flex min-w-0 flex-1 flex-col gap-1 text-left">
            <span class="flex flex-wrap items-center gap-2 text-sm font-semibold text-ink">
              {result.title}
              <span class="rounded-full bg-brand-soft px-2 py-0.5 text-[9px] font-bold uppercase tracking-wide text-brand">{result.section}</span>
            </span>
            {#if result.matchedHeading}
              <span class="text-[11px] font-medium text-brand">In: {#each highlightMatches(result.matchedHeading, searchQuery) as segment}<span class:search-match={segment.matched}>{segment.text}</span>{/each}</span>
            {/if}
            <span class="line-clamp-2 text-xs leading-5 text-muted">{#each highlightMatches(result.excerpt, searchQuery) as segment}<span class:search-match={segment.matched}>{segment.text}</span>{/each}</span>
          </span>
          <span aria-hidden="true" class="text-muted">↵</span>
        </button>
      {/each}
    </div>
  {:else}
    <div class="max-h-[min(55vh,26rem)] p-2">
      <div class="px-4 py-8 text-center">
        <p class="text-sm font-medium text-ink">Find your next step.</p>
        <p class="mt-1 text-xs text-muted">Search the guides, skills, templates and examples.</p>
      </div>
    </div>
  {/if}
  <div class="flex items-center justify-between border-t border-line px-4 py-3 text-[10px] text-muted">
    <span>ForgeKit local search</span>
    <span>{searchIndex.length} resources indexed</span>
  </div>
</dialog>

<dialog
  bind:this={preferencesDialog}
  class="site-dialog preferences-dialog"
  aria-labelledby="preferences-title"
  onclose={onPreferencesClose}
  onclick={(event) => {
    if (event.target === preferencesDialog) closePreferences();
  }}
>
  <div class="flex items-start justify-between gap-4 border-b border-line p-5">
    <div>
      <p class="text-[10px] font-bold uppercase tracking-[0.16em] text-brand">Your reading workspace</p>
      <h2 id="preferences-title" class="mt-1 text-xl font-semibold tracking-tight text-ink">Reading preferences</h2>
      <p class="mt-1 text-xs leading-5 text-muted">Saved only in this browser. No account required.</p>
    </div>
    <button type="button" class="icon-button" onclick={closePreferences} aria-label="Close reading preferences"><span aria-hidden="true">✕</span></button>
  </div>
  <div class="space-y-5 p-5">
    <label class="preference-row">
      <span><span class="preference-title">Appearance</span><span class="preference-description">Choose light, dark or follow your device.</span></span>
      <select class="preference-select" bind:value={preferences.theme}>
        <option value="system">System</option>
        <option value="light">Light</option>
        <option value="dark">Dark</option>
      </select>
    </label>
    <label class="preference-row">
      <span><span class="preference-title">Reading size</span><span class="preference-description">Adjust article text.</span></span>
      <select class="preference-select" bind:value={preferences.fontSize}>
        <option value={14}>Small</option>
        <option value={16}>Default</option>
        <option value={18}>Large</option>
        <option value={20}>Extra large</option>
      </select>
    </label>
    <label class="preference-row">
      <span><span class="preference-title">Reading width</span><span class="preference-description">Set the line length for long-form content.</span></span>
      <select class="preference-select" bind:value={preferences.contentWidth}>
        <option value="compact">Compact</option>
        <option value="comfortable">Comfortable</option>
        <option value="wide">Wide</option>
      </select>
    </label>
    <label class="preference-row">
      <span><span class="preference-title">Line spacing</span><span class="preference-description">Give paragraphs more or less breathing room.</span></span>
      <select class="preference-select" bind:value={preferences.lineHeight}>
        <option value={1.5}>Tight</option>
        <option value={1.7}>Comfortable</option>
        <option value={1.9}>Relaxed</option>
      </select>
    </label>
    <div class="rounded-xl border border-line bg-paper p-4">
      <p class="text-[10px] font-semibold uppercase tracking-wide text-muted">Preview</p>
      <p class="mt-2 text-ink" style={'font-size:' + preferences.fontSize + 'px;line-height:' + preferences.lineHeight}>
        Good documentation makes complex work easier to understand and complete.
      </p>
    </div>
  </div>
  <div class="flex items-center justify-between border-t border-line p-4">
    <button type="button" class="inline-flex min-h-12 items-center rounded-lg px-3 text-xs font-semibold text-muted transition hover:bg-brand-soft hover:text-brand" onclick={resetPreferences}>Reset to defaults</button>
    <button type="button" class="inline-flex min-h-12 items-center justify-center rounded-lg bg-brand px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-brand/90" onclick={closePreferences}>Done</button>
  </div>
</dialog>
