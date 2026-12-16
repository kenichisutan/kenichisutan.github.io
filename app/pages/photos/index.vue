<script setup lang="ts">
useSeoMeta({ title: 'Photos', description: 'Photo albums.' });

const { data: albums } = await useAsyncData('photos-index', () =>
  queryCollection('photos').order('date', 'DESC').all(),
);
</script>

<template>
  <div>
    <h1>Photos</h1>
    <template v-if="albums?.length">
      <section v-for="album in albums" :key="album.id" class="album">
        <h2>{{ album.title }}</h2>
        <div class="grid">
          <figure v-for="image in album.images" :key="image.src">
            <img :src="image.src" :alt="image.alt" loading="lazy" decoding="async" />
            <figcaption v-if="image.caption" class="muted">{{ image.caption }}</figcaption>
          </figure>
        </div>
      </section>
    </template>
    <p v-else class="muted">No photos yet.</p>
  </div>
</template>

<style scoped>
.album {
  margin-bottom: 3rem;
}

.grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(12rem, 1fr));
  gap: 1rem;
}

figure {
  margin: 0;
}

img {
  display: block;
  width: 100%;
  aspect-ratio: 4 / 3;
  object-fit: cover;
  border-radius: var(--radius);
}

figcaption {
  margin-top: 0.4rem;
  font-size: 0.875rem;
}
</style>
