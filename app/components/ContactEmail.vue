<script setup lang="ts">
const { site } = useAppConfig();

const address = ref<string | null>(null);

// Joined only in the browser, so simple scrapers reading the HTML never see a whole address.
onMounted(() => {
  address.value = `${site.contact.user}@${site.contact.domain}`;
});
</script>

<template>
  <a v-if="address" :href="`mailto:${address}`">{{ address }}</a>
  <span v-else>{{ site.contact.user }} [at] {{ site.contact.domain }}</span>
</template>
