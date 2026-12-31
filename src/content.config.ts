import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const notes = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/notes' }),
  schema: z.object({
    title: z.string(),
    topic: z.string(),
    stage: z.enum(['seed', 'growing', 'evergreen']),
    summary: z.string(),
    order: z.number(),
    updated: z.coerce.date().optional(),
    // draft: true 只在首頁顯示標題，不產生文章頁
    draft: z.boolean().default(true),
  }),
});

export const collections = { notes };
