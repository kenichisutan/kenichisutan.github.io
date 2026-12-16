<script setup lang="ts">
const { site } = useAppConfig();

useSeoMeta({ title: 'Home' });

const { data: posts } = await useAsyncData('home-posts', () =>
  queryCollection('blog').order('date', 'DESC').limit(3).all(),
);
</script>

<template>
  <div>
    <section class="intro">
      <h1>{{ site.name }}</h1>
    </section>

    <section v-if="posts?.length" aria-labelledby="latest">
      <h2 id="latest">Latest writing</h2>
      <PostList :posts="posts" />
      <NuxtLink to="/blog">All posts →</NuxtLink>
    </section>
  </div>
</template>

<style scoped>
.intro {
  margin-bottom: 3rem;
}

h1 {
  font-size: clamp(2rem, 6vw, 3rem);
  line-height: 1.1;
  letter-spacing: -0.03em;
  margin: 0 0 0.75rem;
}

h2 {
  font-size: 1rem;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--muted);
}
</style>
