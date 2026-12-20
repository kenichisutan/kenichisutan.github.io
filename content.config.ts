import { defineCollection, defineContentConfig, z } from '@nuxt/content';

export default defineContentConfig({
  collections: {
    blog: defineCollection({
      type: 'page',
      source: 'blog/*.md',
      schema: z.object({
        date: z.string().date(),
        tags: z.array(z.string()).default([]),
        // Filled in at build time from the word count; never set by hand.
        readingTime: z.number().int().positive().optional(),
      }),
    }),
    music: defineCollection({
      type: 'page',
      source: 'music/*.md',
      schema: z.object({
        date: z.string().date(),
        audio: z.string().optional(),
        embed: z.string().url().optional(),
        cover: z.string().optional(),
      }),
    }),
    photos: defineCollection({
      type: 'data',
      source: 'photos/*.yml',
      schema: z.object({
        title: z.string(),
        date: z.string().date(),
        images: z.array(
          z.object({
            src: z.string(),
            alt: z.string(),
            caption: z.string().optional(),
          }),
        ),
      }),
    }),
  },
});
