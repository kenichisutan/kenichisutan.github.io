import { isTheme, THEME_STORAGE_KEY, type Theme } from '#shared/theme';

const LIGHT_QUERY = '(prefers-color-scheme: light)';

function currentTheme(): Theme {
  const chosen = document.documentElement.dataset.theme;
  if (isTheme(chosen)) return chosen;
  return window.matchMedia(LIGHT_QUERY).matches ? 'light' : 'dark';
}

export function useColorTheme() {
  // Unknown until mounted: the static HTML can't know the visitor's theme.
  const theme = ref<Theme | null>(null);

  function syncFromPage(): void {
    theme.value = currentTheme();
  }

  function setTheme(next: Theme): void {
    document.documentElement.dataset.theme = next;
    theme.value = next;
    try {
      localStorage.setItem(THEME_STORAGE_KEY, next);
    } catch {
      // Storage can be blocked (e.g. private browsing); the switch still applies to this page.
    }
  }

  onMounted(() => {
    syncFromPage();
    window.matchMedia(LIGHT_QUERY).addEventListener('change', syncFromPage);
  });

  onBeforeUnmount(() => {
    window.matchMedia(LIGHT_QUERY).removeEventListener('change', syncFromPage);
  });

  return { theme, setTheme };
}
