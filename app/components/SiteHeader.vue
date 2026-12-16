<script setup lang="ts">
import { SECTIONS, type SectionKey } from '#shared/sections';

interface NavItem {
  readonly label: string;
  readonly to: string;
  readonly section: SectionKey;
}

const { site } = useAppConfig();

const NAV_ITEMS: readonly NavItem[] = [
  { label: 'Blog', to: '/blog', section: 'blog' },
  { label: 'Music', to: '/music', section: 'music' },
  { label: 'Photos', to: '/photos', section: 'photos' },
];

const visibleItems = NAV_ITEMS.filter((item) => SECTIONS[item.section]);
</script>

<template>
  <header class="container header">
    <NuxtLink to="/" class="brand">{{ site.name }}</NuxtLink>
    <nav v-if="visibleItems.length" aria-label="Main">
      <ul>
        <li v-for="item in visibleItems" :key="item.to">
          <NuxtLink :to="item.to">{{ item.label }}</NuxtLink>
        </li>
      </ul>
    </nav>
  </header>
</template>

<style scoped>
.header {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem 1.5rem;
  align-items: baseline;
  justify-content: space-between;
  padding-top: 1.5rem;
}

.brand {
  color: var(--text);
  font-weight: 700;
  letter-spacing: -0.01em;
  text-decoration: none;
}

ul {
  display: flex;
  gap: 1.25rem;
  margin: 0;
  padding: 0;
  list-style: none;
}

nav a {
  color: var(--muted);
  text-decoration: none;
}

nav a:hover,
nav a.router-link-active {
  color: var(--text);
}
</style>
