<script setup lang="ts">
const { site } = useAppConfig();

useHead({
  titleTemplate: (title) => (title ? `${title} · ${site.name}` : site.name),
});
useSeoMeta({ description: site.description });
</script>

<template>
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
</template>
