<script setup lang="ts">
const { state } = useAudioPlayer();
const { site } = useAppConfig();
</script>

<template>
  <div class="layout" :class="{ 'has-player': state.track }">
    <a class="skip-link" href="#main">Skip to content</a>
    <SiteHeader />
    <main id="main" class="container">
      <slot />
    </main>
    <footer class="container footer muted">
      <small>© {{ new Date().getFullYear() }} {{ site.name }} · <ContactEmail /></small>
    </footer>
    <AudioPlayerBar />
  </div>
</template>

<style scoped>
.layout {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}

.layout.has-player {
  padding-bottom: var(--player-height);
}

main {
  flex: 1;
  padding-top: 2.5rem;
  padding-bottom: 4rem;
}

.footer {
  padding-top: 1.5rem;
  padding-bottom: 2rem;
  border-top: 1px solid var(--border);
}

.skip-link {
  position: absolute;
  left: -999px;
}

.skip-link:focus {
  left: 1rem;
  top: 1rem;
  z-index: 10;
  padding: 0.5rem 0.75rem;
  background: var(--surface);
  border-radius: var(--radius);
}
</style>
