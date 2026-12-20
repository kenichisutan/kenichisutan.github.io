import { describe, expect, it } from 'vitest';
import { isTheme } from '../shared/theme';

describe('theme helpers', () => {
  it('accepts only known themes from storage', () => {
    expect(isTheme('light')).toBe(true);
    expect(isTheme('dark')).toBe(true);
    expect(isTheme('sepia')).toBe(false);
    expect(isTheme(null)).toBe(false);
  });
});
