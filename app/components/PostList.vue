<script setup lang="ts">
import type { BlogCollectionItem } from '@nuxt/content';

defineProps<{ posts: readonly BlogCollectionItem[] }>();
</script>

<template>
  <ul class="posts">
    <li v-for="post in posts" :key="post.path">
      <NuxtLink :to="post.path">{{ post.title }}</NuxtLink>
      <span class="muted">
        <time :datetime="post.date">{{ formatDate(post.date) }}</time>
        <template v-if="post.readingTime"> │ {{ post.readingTime }} min read</template>
      </span>
    </li>
  </ul>
</template>

<style scoped>
.posts {
  margin: 0 0 1.5rem;
  padding: 0;
  list-style: none;
}

li {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 0.25rem 1rem;
  padding: 0.75rem 0;
  border-bottom: 1px solid var(--border);
}

a {
  color: var(--text);
  text-decoration: none;
}

a:hover {
  color: var(--accent);
}

.muted {
  font-variant-numeric: tabular-nums;
}
</style>
