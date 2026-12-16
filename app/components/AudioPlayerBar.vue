<script setup lang="ts">
const { state, toggle, seek } = useAudioPlayer();

const progress = computed(() => (state.value.duration ? (state.value.currentTime / state.value.duration) * 100 : 0));

function formatTime(seconds: number): string {
  const whole = Math.floor(seconds);
  return `${Math.floor(whole / 60)}:${String(whole % 60).padStart(2, '0')}`;
}

function onSeek(event: Event): void {
  if (!(event.target instanceof HTMLInputElement)) return;
  seek((Number(event.target.value) / 100) * state.value.duration);
}
</script>

<template>
  <aside v-if="state.track" class="player" aria-label="Audio player">
    <button type="button" class="toggle" :aria-label="state.playing ? 'Pause' : 'Play'" @click="toggle()">
      {{ state.playing ? '❚❚' : '▶' }}
    </button>
    <div class="meta">
      <span class="title">{{ state.track.title }}</span>
      <span class="muted time">{{ formatTime(state.currentTime) }} / {{ formatTime(state.duration) }}</span>
    </div>
    <label class="visually-hidden" for="player-seek">Seek</label>
    <input id="player-seek" class="seek" type="range" min="0" max="100" step="0.1" :value="progress" @input="onSeek" />
  </aside>
</template>

<style scoped>
.player {
  position: fixed;
  inset: auto 0 0 0;
  display: grid;
  grid-template-columns: auto 1fr;
  grid-template-rows: auto auto;
  gap: 0.25rem 0.75rem;
  align-items: center;
  height: var(--player-height);
  padding: 0.5rem 1.25rem;
  background: var(--surface);
  border-top: 1px solid var(--border);
}

.toggle {
  grid-row: span 2;
  width: 2.5rem;
  height: 2.5rem;
  border: 0;
  border-radius: 50%;
  background: var(--accent);
  color: var(--bg);
  cursor: pointer;
}

.meta {
  display: flex;
  justify-content: space-between;
  gap: 1rem;
  min-width: 0;
  font-size: 0.875rem;
}

.title {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.time {
  font-variant-numeric: tabular-nums;
}

.seek {
  width: 100%;
  accent-color: var(--accent);
}
</style>
