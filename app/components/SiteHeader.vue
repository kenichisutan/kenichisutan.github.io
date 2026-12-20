<script setup lang="ts">
import { SECTIONS, type SectionKey } from '#shared/sections';

interface NavItem {
  readonly label: string;
  readonly to: string;
  readonly section: SectionKey;
  readonly cellQuirks?: Readonly<Record<number, string>>;
  readonly glyphQuirks?: Readonly<Record<number, string>>;
}

const NAV_ITEMS: readonly NavItem[] = [
  {
    label: 'Blog',
    to: '/blog',
    section: 'blog',
    cellQuirks: { 0: 'tilt-right', 3: 'tilt-left-soft' },
    glyphQuirks: { 1: 'slant-tall', 2: 'squash', 3: 'sink' },
  },
  { label: 'Music', to: '/music', section: 'music' },
  { label: 'Photos', to: '/photos', section: 'photos' },
];

const visibleItems = NAV_ITEMS.filter((item) => SECTIONS[item.section]);
</script>

<template>
  <header class="container header">
    <SiteLogo />
    <div class="actions">
      <nav v-if="visibleItems.length" aria-label="Main">
        <ul>
          <li v-for="item in visibleItems" :key="item.to">
            <NuxtLink :to="item.to" class="boxed" :aria-label="item.label">
              <BoxedWord
                :text="item.label.toLowerCase()"
                :cell-quirks="item.cellQuirks"
                :glyph-quirks="item.glyphQuirks"
              />
            </NuxtLink>
          </li>
        </ul>
      </nav>
      <ThemeToggle />
    </div>
  </header>
</template>

<style scoped>
.header {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem 1.5rem;
  align-items: center;
  justify-content: space-between;
  padding-top: 1.5rem;
}

.actions {
  display: flex;
  gap: 0.875rem;
  align-items: center;
}

ul {
  display: flex;
  gap: 0.875rem;
  margin: 0;
  padding: 0;
  list-style: none;
}
</style>
