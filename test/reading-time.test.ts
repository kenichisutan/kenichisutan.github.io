import { describe, expect, it } from 'vitest';
import { countWords, readingMinutes, WORDS_PER_MINUTE } from '../shared/reading-time';

describe('countWords', () => {
  it('ignores front matter', () => {
    expect(countWords('---\ntitle: Three words here\ndate: 2026-12-17\n---\n\nOne two three.')).toBe(3);
  });

  it('counts link text but not link targets', () => {
    expect(countWords('See [the paper](https://example.com/a-long/path) now.')).toBe(4);
  });

  it('skips fenced code', () => {
    expect(countWords('Before.\n\n```ts\nconst lots = of + code;\n```\n\nAfter.')).toBe(2);
  });

  it('keeps contractions and hyphenated words whole', () => {
    expect(countWords('Models don’t strike: middle-class dream.')).toBe(5);
  });
});

describe('readingMinutes', () => {
  it('rounds up to whole minutes', () => {
    expect(readingMinutes('word '.repeat(WORDS_PER_MINUTE + 1))).toBe(2);
  });

  it('never reports zero minutes', () => {
    expect(readingMinutes('')).toBe(1);
  });
});
