<script setup lang="ts">
import type { MusicCollectionItem } from '@nuxt/content';

useSeoMeta({ title: 'Music', description: 'Original music.' });

const { play } = useAudioPlayer();

const { data: tracks } = await useAsyncData('music-index', () => queryCollection('music').order('date', 'DESC').all());

function playTrack(track: MusicCollectionItem): void {
  if (!track.audio) return;
  play({ id: track.path, title: track.title, src: track.audio });
}
</script>

<template>
  <div>
    <h1>Music</h1>
    <ul v-if="tracks?.length" class="tracks">
      <li v-for="track in tracks" :key="track.path">
        <button v-if="track.audio" type="button" :aria-label="`Play ${track.title}`" @click="playTrack(track)">
          ▶
        </button>
        <span>{{ track.title }}</span>
        <time class="muted" :datetime="track.date">{{ formatDate(track.date) }}</time>
      </li>
    </ul>
    <p v-else class="muted">Nothing here yet. Tracks will show up soon.</p>
  </div>
</template>

<style scoped>
.tracks {
  margin: 0;
  padding: 0;
  list-style: none;
}

li {
  display: grid;
  grid-template-columns: auto 1fr auto;
  gap: 1rem;
  align-items: center;
  padding: 0.75rem 0;
  border-bottom: 1px solid var(--border);
}

button {
  width: 2rem;
  height: 2rem;
  border: 1px solid var(--border);
  border-radius: 50%;
  background: transparent;
  color: var(--accent);
  cursor: pointer;
}
</style>
