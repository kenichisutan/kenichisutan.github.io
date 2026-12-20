<script setup lang="ts">
const { theme, setTheme } = useColorTheme();
</script>

<template>
  <div class="boxed theme-switch" role="group" aria-label="Colour theme">
    <button
      type="button"
      class="boxed-cell light"
      lang="ja"
      aria-label="Light mode"
      title="light"
      :aria-pressed="theme === null ? undefined : theme === 'light'"
      @click="setTheme('light')"
    >
      明
    </button>
    <button
      type="button"
      class="boxed-cell dark"
      lang="ja"
      aria-label="Dark mode"
      title="dark"
      :aria-pressed="theme === null ? undefined : theme === 'dark'"
      @click="setTheme('dark')"
    >
      暗
    </button>
  </div>
</template>

<style scoped>
button {
  width: 2.125rem;
  padding: 0;
  border-top: 0;
  border-bottom: 0;
  border-left: 0;
  background: transparent;
  color: var(--accent);
  font-family: 'Hiragino Mincho ProN', 'Yu Mincho', 'Noto Serif JP', serif;
  font-size: 1.0625rem;
  font-weight: 700;
  cursor: pointer;
}
</style>

<style>
/* Unscoped: the filled box follows the <html> theme, which lives outside the component.
   :where() keeps these low in specificity so the hover fill below can win. */
.theme-switch .dark {
  background: var(--accent);
  color: var(--bg);
}

:where(:root[data-theme='light']) .theme-switch .light {
  background: var(--accent);
  color: var(--bg);
}

:where(:root[data-theme='light']) .theme-switch .dark {
  background: transparent;
  color: var(--accent);
}

@media (prefers-color-scheme: light) {
  :where(:root:not([data-theme='dark'])) .theme-switch .light {
    background: var(--accent);
    color: var(--bg);
  }

  :where(:root:not([data-theme='dark'])) .theme-switch .dark {
    background: transparent;
    color: var(--accent);
  }
}

.theme-switch .boxed-cell:hover {
  background: var(--accent);
  color: var(--bg);
}

/* With both boxes filled, a light divider keeps them apart. */
.theme-switch:hover .light {
  border-right-color: var(--bg);
}
</style>
