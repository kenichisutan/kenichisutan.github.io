<script setup lang="ts">
useSeoMeta({ title: 'Home' });

const { data: posts } = await useAsyncData('home-posts', () =>
  queryCollection('blog').order('date', 'DESC').limit(3).all(),
);
</script>

<template>
  <div>
    <h1>Home</h1>

    <section v-if="posts?.length" aria-labelledby="latest">
      <h2 id="latest">Latest writing</h2>
      <PostList :posts="posts" />
      <NuxtLink to="/blog">All posts →</NuxtLink>
    </section>
  </div>
</template>

<style scoped>
h2 {
  font-size: 1rem;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--muted);
}
</style>
