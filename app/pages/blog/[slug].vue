<script setup lang="ts">
const route = useRoute();

const { data: post } = await useAsyncData(`blog-${route.path}`, () => queryCollection('blog').path(route.path).first());

if (!post.value) {
  throw createError({ statusCode: 404, statusMessage: 'Post not found', fatal: true });
}

useSeoMeta({ title: post.value.title, description: post.value.description });
</script>

<template>
  <article v-if="post" class="post">
    <header>
      <h1>{{ post.title }}</h1>
      <p class="meta muted">
        <time :datetime="post.date">{{ formatDate(post.date) }}</time>
        <template v-if="post.readingTime"> │ {{ post.readingTime }} min read</template>
      </p>
    </header>
    <ContentRenderer :value="post" class="prose" />
    <p class="disclaimer muted">all opinions are my own.</p>
    <NuxtLink to="/blog">← All posts</NuxtLink>
  </article>
</template>

<style scoped>
header {
  margin-bottom: 2rem;
}

h1 {
  margin-bottom: 0.25rem;
  line-height: 1.2;
}

.meta {
  margin: 0;
}

.prose {
  margin-bottom: 2rem;
}

.disclaimer {
  margin-bottom: 3rem;
  padding-top: 1rem;
  border-top: 1px solid var(--border);
  font-size: 0.875rem;
  font-style: italic;
}
</style>
