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
    // 發布日期：發布後依日期排，新的在前
    date: z.coerce.date().optional(),
    // 只用來排還沒發布的草稿，數字小的在前
    order: z.number().default(99),
    // draft: true 只在首頁顯示標題，不產生文章頁
    draft: z.boolean().default(true),
  }).refine((n) => n.draft || n.date, { message: '發布的筆記要填 date，例如 2026-12-31' }),
});

export const collections = { notes };
