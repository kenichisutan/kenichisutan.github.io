<script setup lang="ts">
import type { NuxtError } from '#app';

const props = defineProps<{ error: NuxtError }>();

const isNotFound = computed(() => props.error.statusCode === 404);

useSeoMeta({ title: isNotFound.value ? 'Not found' : 'Error' });
</script>

<template>
  <NuxtLayout>
    <h1>{{ isNotFound ? 'Page not found' : 'Something went wrong' }}</h1>
    <p class="muted">{{ isNotFound ? "That page doesn't exist." : 'Please try again later.' }}</p>
    <NuxtLink to="/" @click.prevent="clearError({ redirect: '/' })">← Back home</NuxtLink>
  </NuxtLayout>
</template>
