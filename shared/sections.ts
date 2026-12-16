export type SectionKey = 'blog' | 'music' | 'photos';

// Set a section to false to hide it from the menu, skip it in the build and 404 its pages.
export const SECTIONS: Readonly<Record<SectionKey, boolean>> = {
  blog: true,
  music: false,
  photos: false,
};

export function sectionOfPath(path: string): SectionKey | null {
  const segment = path.split('/')[1];
  return segment === 'blog' || segment === 'music' || segment === 'photos' ? segment : null;
}

export function hiddenSectionPaths(): string[] {
  return Object.entries(SECTIONS)
    .filter(([, enabled]) => !enabled)
    .map(([key]) => `/${key}`);
}
