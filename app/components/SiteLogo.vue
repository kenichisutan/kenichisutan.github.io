<script setup lang="ts">
const { site } = useAppConfig();

const CELL_QUIRKS: Readonly<Record<number, string>> = {
  0: 'tilt-left',
  1: 'italic',
  2: 'tall',
  4: 'tilt-right',
  7: 'wide',
  8: 'tilt-left-soft',
};

const GLYPH_QUIRKS: Readonly<Record<number, string>> = {
  5: 'lean-right',
  6: 'slant-tall',
  7: 'sink',
  8: 'swell',
};
</script>

<template>
  <NuxtLink to="/" class="boxed logo" :aria-label="`${site.name}, home`">
    <BoxedWord :text="site.logoText" :cell-quirks="CELL_QUIRKS" :glyph-quirks="GLYPH_QUIRKS" />
  </NuxtLink>
</template>

<style scoped>
.logo {
  flex-wrap: wrap;
}
</style>
