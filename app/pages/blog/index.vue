<script setup lang="ts">
useSeoMeta({ title: 'Blog', description: 'Writing and notes.' });

const { data: posts } = await useAsyncData('blog-index', () => queryCollection('blog').order('date', 'DESC').all());
</script>

<template>
  <div>
    <h1>Blog</h1>
    <PostList v-if="posts?.length" :posts="posts" />
    <p v-else class="muted">No posts yet.</p>
  </div>
</template>
