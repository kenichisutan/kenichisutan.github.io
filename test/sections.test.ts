import { describe, expect, it } from 'vitest';
import { sectionOfPath } from '../shared/sections';

describe('sectionOfPath', () => {
  it('maps section roots and nested pages to their section', () => {
    expect(sectionOfPath('/music')).toBe('music');
    expect(sectionOfPath('/photos/')).toBe('photos');
    expect(sectionOfPath('/blog/some-post')).toBe('blog');
  });

  it('returns null for pages outside any section', () => {
    expect(sectionOfPath('/')).toBeNull();
    expect(sectionOfPath('/musician')).toBeNull();
    expect(sectionOfPath('/about')).toBeNull();
  });
});
