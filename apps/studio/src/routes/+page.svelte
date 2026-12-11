<script lang="ts">
  import { onMount } from 'svelte';
  import { applyTheme, type ThemeMode } from '@ui/tokens';
  import { Badge, Button, Dialog, Input } from '@ui/core';
  import { SeoHead } from '@ui/seo';
  import BlockRenderer from '$lib/BlockRenderer.svelte';
  import {
    COMPONENT_REGISTRY,
    createBlockFromMeta,
    createInitialDocument,
    getComponentMeta
  } from '$lib/registry.meta.js';
  import type {
    ComponentMeta,
    StudioMode,
    StudioPageDocument,
    ViewportMode
  } from '$lib/studio-types.js';

  const STORAGE_KEY = 'ui-studio-page-doc-v1';

  function cloneDoc(d: StudioPageDocument): StudioPageDocument {
    return JSON.parse(JSON.stringify(d)) as StudioPageDocument;
  }

  const initialDoc = createInitialDocument();
  let doc = $state<StudioPageDocument>(cloneDoc(initialDoc));
  let history = $state<StudioPageDocument[]>([cloneDoc(initialDoc)]);
  let historyIndex = $state(0);

  let mode = $state<StudioMode>('designer');
  let viewport = $state<ViewportMode>('desktop');
  let theme = $state<ThemeMode>('light');
  let selectedBlockId = $state<string | null>(initialDoc.blocks[0]?.id ?? null);
  let rightTab = $state<'props' | 'seo'>('props');
  let jsonDialogOpen = $state(false);
  let importJsonText = $state('');
  let importError = $state('');
  let saveStatus = $state('');
  let draggedBlockIndex = $state<number | null>(null);

  const canUndo = $derived(historyIndex > 0);
  const canRedo = $derived(historyIndex < history.length - 1);

  const selectedBlock = $derived(doc.blocks.find((b) => b.id === selectedBlockId) ?? null);
  const selectedMeta = $derived(selectedBlock ? getComponentMeta(selectedBlock.type) : undefined);

  const visibleProps = $derived.by(() => {
    if (!selectedMeta) return [];
    if (mode === 'customer') {
      return selectedMeta.props.filter((p) => p.editableByCustomer);
    }
    return selectedMeta.props;
  });

  const canvasMaxWidth = $derived.by(() => {
    if (viewport === 'mobile') return '390px';
    if (viewport === 'tablet') return '768px';
    return doc.layout.maxWidth === 'sm'
      ? '640px'
      : doc.layout.maxWidth === 'md'
        ? '840px'
        : doc.layout.maxWidth === 'lg'
          ? '1040px'
          : '100%';
  });

  function pushHistory(nextDoc: StudioPageDocument) {
    const snap = cloneDoc(nextDoc);
    const sliced = history.slice(0, historyIndex + 1);
    sliced.push(snap);
    if (sliced.length > 40) sliced.shift();
    history = sliced;
    historyIndex = history.length - 1;
    persistLocal(nextDoc);
  }

  function persistLocal(targetDoc: StudioPageDocument) {
    if (typeof localStorage === 'undefined') return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(targetDoc));
      saveStatus = 'Saved';
    } catch {
      saveStatus = '';
    }
  }

  function undo() {
    if (!canUndo) return;
    historyIndex -= 1;
    doc = cloneDoc(history[historyIndex]!);
    persistLocal(doc);
  }

  function redo() {
    if (!canRedo) return;
    historyIndex += 1;
    doc = cloneDoc(history[historyIndex]!);
    persistLocal(doc);
  }

  function handleKeydown(e: KeyboardEvent) {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'z') {
      e.preventDefault();
      if (e.shiftKey) {
        redo();
      } else {
        undo();
      }
    }
  }

  onMount(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as StudioPageDocument;
        if (parsed && Array.isArray(parsed.blocks) && parsed.layout && parsed.seo) {
          doc = parsed;
          history = [cloneDoc(parsed)];
          historyIndex = 0;
          selectedBlockId = parsed.blocks[0]?.id ?? null;
        }
      }
    } catch {
      // Ignore invalid localStorage data
    }
  });

  function toggleTheme() {
    theme = theme === 'light' ? 'dark' : 'light';
    applyTheme(theme);
  }

  function addBlock(meta: ComponentMeta) {
    if (mode !== 'designer') return;
    const block = createBlockFromMeta(meta);
    doc.blocks = [...doc.blocks, block];
    selectedBlockId = block.id;
    rightTab = 'props';
    pushHistory(doc);
  }

  function duplicateBlock(index: number) {
    if (mode !== 'designer') return;
    const source = doc.blocks[index];
    if (!source) return;
    const copy = {
      id: `blk_${Math.random().toString(36).slice(2, 9)}`,
      type: source.type,
      props: { ...source.props }
    };
    const next = [...doc.blocks];
    next.splice(index + 1, 0, copy);
    doc.blocks = next;
    selectedBlockId = copy.id;
    pushHistory(doc);
  }

  function moveBlock(index: number, delta: number) {
    if (mode !== 'designer') return;
    const target = index + delta;
    if (target < 0 || target >= doc.blocks.length) return;
    const next = [...doc.blocks];
    const [item] = next.splice(index, 1);
    next.splice(target, 0, item!);
    doc.blocks = next;
    pushHistory(doc);
  }

  function deleteBlock(id: string) {
    if (mode !== 'designer') return;
    doc.blocks = doc.blocks.filter((b) => b.id !== id);
    if (selectedBlockId === id) {
      selectedBlockId = doc.blocks[0]?.id ?? null;
    }
    pushHistory(doc);
  }

  function handleDragStart(index: number) {
    if (mode !== 'designer') return;
    draggedBlockIndex = index;
  }

  function handleDrop(targetIndex: number) {
    if (mode !== 'designer' || draggedBlockIndex === null || draggedBlockIndex === targetIndex) {
      draggedBlockIndex = null;
      return;
    }
    const next = [...doc.blocks];
    const [moved] = next.splice(draggedBlockIndex, 1);
    next.splice(targetIndex, 0, moved!);
    doc.blocks = next;
    draggedBlockIndex = null;
    pushHistory(doc);
  }

  function updateProp(propName: string, value: string | boolean | number) {
    if (!selectedBlock) return;
    selectedBlock.props[propName] = value;
    pushHistory(doc);
  }

  function openJsonDialog() {
    importJsonText = JSON.stringify(doc, null, 2);
    importError = '';
    jsonDialogOpen = true;
  }

  function applyImportedJson() {
    try {
      const parsed = JSON.parse(importJsonText) as StudioPageDocument;
      if (!parsed || !Array.isArray(parsed.blocks) || !parsed.layout || !parsed.seo) {
        importError = 'Invalid page schema: must include blocks, layout, and seo.';
        return;
      }
      doc = parsed;
      selectedBlockId = parsed.blocks[0]?.id ?? null;
      pushHistory(doc);
      importError = '';
      jsonDialogOpen = false;
    } catch (err) {
      importError = err instanceof Error ? err.message : 'Invalid JSON';
    }
  }

  function resetDocument() {
    doc = createInitialDocument();
    selectedBlockId = doc.blocks[0]?.id ?? null;
    pushHistory(doc);
  }
</script>

<svelte:window onkeydown={handleKeydown} />

<SeoHead
  meta={{
    title: doc.seo.metaTitle || 'Studio Page',
    description: doc.seo.metaDescription,
    ogImage: doc.seo.ogImage || undefined,
    canonical: doc.seo.canonicalUrl || undefined,
    noIndex: doc.seo.noIndex
  }}
/>

<div class="studio-shell">
  <!-- Top Toolbar -->
  <header class="studio-toolbar">
    <div class="toolbar-group">
      <strong>Studio</strong>
      <Badge variant={mode === 'designer' ? 'primary' : 'warning'}>
        {mode === 'designer' ? 'Designer' : 'Customer'}
      </Badge>
      <code class="slug-pill">/{doc.slug}</code>
      {#if saveStatus}
        <span class="save-badge">{saveStatus}</span>
      {/if}
    </div>

    <!-- Responsive Viewport Switcher -->
    <div class="toolbar-group">
      {#each ['desktop', 'tablet', 'mobile'] as vp}
        <Button
          variant={viewport === vp ? 'secondary' : 'ghost'}
          size="sm"
          onclick={() => (viewport = vp as ViewportMode)}
        >
          {vp === 'desktop' ? 'Desktop' : vp === 'tablet' ? 'Tablet' : 'Mobile'}
        </Button>
      {/each}
    </div>

    <div class="toolbar-group">
      <Button variant="outline" size="sm" disabled={!canUndo} onclick={undo} title="Undo (Ctrl+Z)">
        ↶
      </Button>
      <Button
        variant="outline"
        size="sm"
        disabled={!canRedo}
        onclick={redo}
        title="Redo (Ctrl+Shift+Z)"
      >
        ↷
      </Button>
      <Button
        variant={mode === 'designer' ? 'primary' : 'outline'}
        size="sm"
        onclick={() => (mode = 'designer')}
      >
        Designer
      </Button>
      <Button
        variant={mode === 'customer' ? 'primary' : 'outline'}
        size="sm"
        onclick={() => (mode = 'customer')}
      >
        Customer
      </Button>
      <Button variant="ghost" size="sm" onclick={toggleTheme}>
        {theme === 'light' ? 'Dark' : 'Light'}
      </Button>
      <Button variant="secondary" size="sm" onclick={openJsonDialog}>JSON</Button>
    </div>
  </header>

  <div class="studio-workspace">
    <!-- Left Sidebar: Component Palette & Flex/Stack Layout -->
    <aside class="studio-sidebar">
      {#if mode === 'designer'}
        <section class="panel-section">
          <h3 class="panel-title">Components</h3>
          <div class="palette-list">
            {#each COMPONENT_REGISTRY as comp (comp.type)}
              <button class="palette-item" onclick={() => addBlock(comp)}>
                <div class="palette-item__head">
                  <strong>{comp.label}</strong>
                  <Badge variant="outline">{comp.category}</Badge>
                </div>
                <span class="palette-item__desc">{comp.description}</span>
              </button>
            {/each}
          </div>
        </section>

        <section class="panel-section">
          <h3 class="panel-title">Flex / Stack Layout</h3>
          <div class="field-stack">
            <label class="field-label">
              Direction
              <select
                class="native-select"
                bind:value={doc.layout.direction}
                onchange={() => pushHistory(doc)}
              >
                <option value="column">Stack (Column)</option>
                <option value="row">Flex Row (Wrap)</option>
              </select>
            </label>

            <label class="field-label">
              Gap
              <select
                class="native-select"
                bind:value={doc.layout.gap}
                onchange={() => pushHistory(doc)}
              >
                <option value="2">Tight (space-2)</option>
                <option value="4">Normal (space-4)</option>
                <option value="6">Relaxed (space-6)</option>
                <option value="8">Spacious (space-8)</option>
              </select>
            </label>

            <label class="field-label">
              Container Width
              <select
                class="native-select"
                bind:value={doc.layout.maxWidth}
                onchange={() => pushHistory(doc)}
              >
                <option value="sm">Small (640px)</option>
                <option value="md">Medium (840px)</option>
                <option value="lg">Large (1040px)</option>
                <option value="full">Full Width</option>
              </select>
            </label>

            <Button variant="ghost" size="sm" onclick={resetDocument}>Reset to Default Page</Button>
          </div>
        </section>
      {:else}
        <section class="panel-section">
          <h3 class="panel-title">Customer Editor</h3>
          <p class="panel-hint">
            Layout structure and component variants are locked. Select any block on the canvas to
            edit its text content or update page SEO metadata.
          </p>
        </section>
      {/if}
    </aside>

    <!-- Center Canvas -->
    <main class="studio-canvas-area">
      <div
        class="studio-canvas"
        class:studio-canvas--framed={viewport !== 'desktop'}
        style="
          max-width: {canvasMaxWidth};
          flex-direction: {doc.layout.direction};
          flex-wrap: {doc.layout.direction === 'row' ? 'wrap' : 'nowrap'};
          gap: var(--ui-space-{doc.layout.gap});
        "
      >
        {#if doc.blocks.length === 0}
          <div class="canvas-empty">
            <p>Canvas is empty. Click a component in the left palette to add it.</p>
          </div>
        {/if}

        {#each doc.blocks as block, idx (block.id)}
          <!-- svelte-ignore a11y_no_static_element_interactions -->
          <div
            class="canvas-block"
            class:canvas-block--selected={selectedBlockId === block.id}
            style={doc.layout.direction === 'row' ? 'flex: 1 1 320px;' : 'width: 100%;'}
            draggable={mode === 'designer'}
            ondragstart={() => handleDragStart(idx)}
            ondragover={(e) => e.preventDefault()}
            ondrop={() => handleDrop(idx)}
            onclick={() => (selectedBlockId = block.id)}
            onkeydown={(e) => e.key === 'Enter' && (selectedBlockId = block.id)}
          >
            <div class="block-chrome">
              <span class="block-chrome__label">
                {getComponentMeta(block.type)?.label ?? block.type}
              </span>
              {#if mode === 'designer'}
                <div class="block-chrome__actions">
                  <button
                    class="chrome-btn"
                    onclick={(e) => {
                      e.stopPropagation();
                      moveBlock(idx, -1);
                    }}
                    disabled={idx === 0}
                    title="Move up"
                  >
                    ↑
                  </button>
                  <button
                    class="chrome-btn"
                    onclick={(e) => {
                      e.stopPropagation();
                      moveBlock(idx, 1);
                    }}
                    disabled={idx === doc.blocks.length - 1}
                    title="Move down"
                  >
                    ↓
                  </button>
                  <button
                    class="chrome-btn"
                    onclick={(e) => {
                      e.stopPropagation();
                      duplicateBlock(idx);
                    }}
                    title="Duplicate block"
                  >
                    ⧉
                  </button>
                  <button
                    class="chrome-btn chrome-btn--danger"
                    onclick={(e) => {
                      e.stopPropagation();
                      deleteBlock(block.id);
                    }}
                    title="Delete block"
                  >
                    ✕
                  </button>
                </div>
              {/if}
            </div>

            <BlockRenderer {block} />
          </div>
        {/each}
      </div>
    </main>

    <!-- Right Inspector Panel -->
    <aside class="studio-inspector">
      <div class="inspector-tabs">
        <button
          class="inspector-tab"
          class:inspector-tab--active={rightTab === 'props'}
          onclick={() => (rightTab = 'props')}
        >
          Properties
        </button>
        <button
          class="inspector-tab"
          class:inspector-tab--active={rightTab === 'seo'}
          onclick={() => (rightTab = 'seo')}
        >
          Page SEO
        </button>
      </div>

      {#if rightTab === 'props'}
        {#if selectedBlock && selectedMeta}
          <div class="panel-section">
            <div class="inspector-head">
              <strong>{selectedMeta.label}</strong>
              <Badge variant="outline">{selectedMeta.category}</Badge>
            </div>

            <div class="field-stack">
              {#each visibleProps as field (field.name)}
                {#if field.type === 'text'}
                  <Input
                    label={field.label}
                    size="sm"
                    value={String(selectedBlock.props[field.name] ?? '')}
                    oninput={(e) => updateProp(field.name, e.currentTarget.value)}
                  />
                {:else if field.type === 'textarea'}
                  <label class="field-label">
                    {field.label}
                    <textarea
                      class="native-textarea"
                      rows="3"
                      value={String(selectedBlock.props[field.name] ?? '')}
                      oninput={(e) => updateProp(field.name, e.currentTarget.value)}
                    ></textarea>
                  </label>
                {:else if field.type === 'select'}
                  <label class="field-label">
                    {field.label}
                    <select
                      class="native-select"
                      value={String(selectedBlock.props[field.name] ?? '')}
                      onchange={(e) => updateProp(field.name, e.currentTarget.value)}
                    >
                      {#each field.options ?? [] as opt}
                        <option value={opt}>{opt}</option>
                      {/each}
                    </select>
                  </label>
                {:else if field.type === 'number'}
                  <label class="field-label">
                    {field.label}
                    <input
                      class="native-select"
                      type="number"
                      min="3"
                      max="6"
                      value={Number(selectedBlock.props[field.name] ?? 5)}
                      oninput={(e) => updateProp(field.name, Number(e.currentTarget.value))}
                    />
                  </label>
                {:else if field.type === 'boolean'}
                  <label class="checkbox-label">
                    <input
                      type="checkbox"
                      checked={Boolean(selectedBlock.props[field.name])}
                      onchange={(e) => updateProp(field.name, e.currentTarget.checked)}
                    />
                    <span>{field.label}</span>
                  </label>
                {/if}
              {/each}
            </div>
          </div>
        {:else}
          <div class="panel-section">
            <p class="panel-hint">Select a block on the canvas to inspect its properties.</p>
          </div>
        {/if}
      {:else}
        <div class="panel-section">
          <h3 class="panel-title">Page-Level SEO (@ui/seo)</h3>
          <div class="field-stack">
            <Input
              label="Meta Title"
              size="sm"
              bind:value={doc.seo.metaTitle}
              onchange={() => pushHistory(doc)}
            />
            <label class="field-label">
              Meta Description
              <textarea
                class="native-textarea"
                rows="3"
                bind:value={doc.seo.metaDescription}
                onchange={() => pushHistory(doc)}
              ></textarea>
            </label>
            <Input
              label="OG Image URL"
              size="sm"
              bind:value={doc.seo.ogImage}
              onchange={() => pushHistory(doc)}
            />
            <Input
              label="Canonical URL"
              size="sm"
              bind:value={doc.seo.canonicalUrl}
              onchange={() => pushHistory(doc)}
            />
            <label class="checkbox-label">
              <input
                type="checkbox"
                bind:checked={doc.seo.noIndex}
                onchange={() => pushHistory(doc)}
              />
              <span>noindex, nofollow</span>
            </label>
          </div>
        </div>
      {/if}
    </aside>
  </div>
</div>

<Dialog
  bind:open={jsonDialogOpen}
  title="Import / Export Page JSON"
  description="Copy to save to Strapi, or edit/paste a StudioPageDocument JSON and click Apply."
>
  <textarea class="json-editor" rows="14" bind:value={importJsonText}></textarea>
  {#if importError}
    <p class="import-error">{importError}</p>
  {/if}
  {#snippet footer()}
    <Button variant="ghost" size="sm" onclick={() => (jsonDialogOpen = false)}>Close</Button>
    <Button variant="primary" size="sm" onclick={applyImportedJson}>Apply JSON</Button>
  {/snippet}
</Dialog>

<style>
  .studio-shell {
    display: flex;
    flex-direction: column;
    height: 100vh;
    overflow: hidden;
  }

  .studio-toolbar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: var(--ui-space-3) var(--ui-space-5);
    background-color: var(--ui-color-bg-elevated);
    border-bottom: 1px solid var(--ui-color-border);
    gap: var(--ui-space-3);
    flex-wrap: wrap;
  }

  .toolbar-group {
    display: flex;
    align-items: center;
    gap: var(--ui-space-2);
  }

  .slug-pill {
    font-family: var(--ui-font-mono);
    font-size: var(--ui-text-xs);
    padding: var(--ui-space-1) var(--ui-space-2);
    background: var(--ui-color-surface);
    border-radius: var(--ui-radius-sm);
    color: var(--ui-color-fg-muted);
  }

  .save-badge {
    font-size: var(--ui-text-xs);
    color: var(--ui-color-success);
  }

  .studio-workspace {
    display: grid;
    grid-template-columns: 260px 1fr 300px;
    flex: 1;
    min-height: 0;
  }

  .studio-sidebar,
  .studio-inspector {
    background-color: var(--ui-color-bg-subtle);
    overflow-y: auto;
    display: flex;
    flex-direction: column;
  }

  .studio-sidebar {
    border-right: 1px solid var(--ui-color-border);
  }

  .studio-inspector {
    border-left: 1px solid var(--ui-color-border);
  }

  .panel-section {
    padding: var(--ui-space-4);
    border-bottom: 1px solid var(--ui-color-border);
    display: flex;
    flex-direction: column;
    gap: var(--ui-space-3);
  }

  .panel-title {
    font-size: var(--ui-text-xs);
    text-transform: uppercase;
    letter-spacing: 0.06em;
    color: var(--ui-color-fg-muted);
  }

  .panel-hint {
    font-size: var(--ui-text-xs);
    color: var(--ui-color-fg-muted);
    line-height: var(--ui-leading-relaxed);
  }

  .palette-list {
    display: flex;
    flex-direction: column;
    gap: var(--ui-space-2);
  }

  .palette-item {
    text-align: left;
    padding: var(--ui-space-3);
    background: var(--ui-color-bg-elevated);
    border: 1px solid var(--ui-color-border);
    border-radius: var(--ui-radius-md);
    cursor: pointer;
    display: flex;
    flex-direction: column;
    gap: var(--ui-space-1);
    color: var(--ui-color-fg);
  }

  .palette-item:hover {
    border-color: var(--ui-color-primary);
  }

  .palette-item__head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    font-size: var(--ui-text-sm);
  }

  .palette-item__desc {
    font-size: var(--ui-text-xs);
    color: var(--ui-color-fg-muted);
  }

  .studio-canvas-area {
    overflow-y: auto;
    padding: var(--ui-space-6);
    background-color: var(--ui-color-bg);
  }

  .studio-canvas {
    margin: 0 auto;
    display: flex;
    transition: max-width var(--ui-duration-normal) var(--ui-ease-out);
  }

  .studio-canvas--framed {
    padding: var(--ui-space-4);
    border: 1px solid var(--ui-color-border-strong);
    border-radius: var(--ui-radius-xl);
    box-shadow: var(--ui-shadow-lg);
    background-color: var(--ui-color-bg-subtle);
  }

  .canvas-empty {
    width: 100%;
    padding: var(--ui-space-12);
    border: 2px dashed var(--ui-color-border-strong);
    border-radius: var(--ui-radius-lg);
    text-align: center;
    color: var(--ui-color-fg-muted);
  }

  .canvas-block {
    position: relative;
    border: 2px solid transparent;
    border-radius: var(--ui-radius-lg);
    padding: var(--ui-space-2);
    transition: border-color var(--ui-duration-fast) var(--ui-ease-out);
  }

  .canvas-block:hover {
    border-color: var(--ui-color-border-strong);
  }

  .canvas-block--selected {
    border-color: var(--ui-color-primary);
  }

  .block-chrome {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: var(--ui-space-2);
    font-size: var(--ui-text-xs);
    color: var(--ui-color-fg-muted);
  }

  .block-chrome__actions {
    display: flex;
    gap: var(--ui-space-1);
  }

  .chrome-btn {
    background: var(--ui-color-surface);
    border: 1px solid var(--ui-color-border);
    border-radius: var(--ui-radius-sm);
    color: var(--ui-color-fg);
    padding: 2px 6px;
    font-size: var(--ui-text-xs);
    cursor: pointer;
  }

  .chrome-btn--danger {
    color: var(--ui-color-destructive);
  }

  .inspector-tabs {
    display: grid;
    grid-template-columns: 1fr 1fr;
    border-bottom: 1px solid var(--ui-color-border);
  }

  .inspector-tab {
    padding: var(--ui-space-3);
    background: transparent;
    border: none;
    border-bottom: 2px solid transparent;
    font-size: var(--ui-text-sm);
    font-weight: var(--ui-weight-medium);
    color: var(--ui-color-fg-muted);
    cursor: pointer;
  }

  .inspector-tab--active {
    color: var(--ui-color-fg);
    border-bottom-color: var(--ui-color-primary);
    background: var(--ui-color-bg-elevated);
  }

  .inspector-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
  }

  .field-stack {
    display: flex;
    flex-direction: column;
    gap: var(--ui-space-3);
  }

  .field-label {
    display: flex;
    flex-direction: column;
    gap: var(--ui-space-1);
    font-size: var(--ui-text-xs);
    font-weight: var(--ui-weight-medium);
    color: var(--ui-color-fg);
  }

  .native-select,
  .native-textarea {
    width: 100%;
    padding: var(--ui-space-2);
    font-family: var(--ui-font-sans);
    font-size: var(--ui-text-sm);
    color: var(--ui-color-fg);
    background: var(--ui-color-bg-elevated);
    border: 1px solid var(--ui-color-border-strong);
    border-radius: var(--ui-radius-md);
  }

  .checkbox-label {
    display: flex;
    align-items: center;
    gap: var(--ui-space-2);
    font-size: var(--ui-text-sm);
    cursor: pointer;
  }

  .json-editor {
    width: 100%;
    padding: var(--ui-space-3);
    background: var(--ui-color-bg-subtle);
    color: var(--ui-color-fg);
    border: 1px solid var(--ui-color-border-strong);
    border-radius: var(--ui-radius-md);
    font-family: var(--ui-font-mono);
    font-size: var(--ui-text-xs);
    resize: vertical;
  }

  .import-error {
    color: var(--ui-color-destructive);
    font-size: var(--ui-text-xs);
    margin-top: var(--ui-space-2);
  }
</style>
