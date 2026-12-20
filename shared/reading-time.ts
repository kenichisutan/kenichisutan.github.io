export const WORDS_PER_MINUTE = 230;

const FRONT_MATTER = /^---\r?\n[\s\S]*?\r?\n---\r?\n?/;
const CODE_FENCE = /^```[\s\S]*?^```/gm;
const LINK_TARGET = /\]\([^)]*\)/g;
const WORD = /[\p{L}\p{N}][\p{L}\p{N}'’-]*/gu;

export function countWords(markdown: string): number {
  const prose = markdown.replace(FRONT_MATTER, '').replace(CODE_FENCE, ' ').replace(LINK_TARGET, ']');
  return prose.match(WORD)?.length ?? 0;
}

export function readingMinutes(markdown: string): number {
  return Math.max(1, Math.ceil(countWords(markdown) / WORDS_PER_MINUTE));
}
