import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const blog = defineCollection({
  loader: glob({ base: './src/content/blog', pattern: '**/*.{md,mdx}' }),
  schema: ({ image }) => z.object({
    title: z.string(),
    summary: z.string().max(200), // 列表页展示的摘要
    pubDate: z.coerce.date(),     // 自动将 frontmatter 字符串转为 Date
    updatedDate: z.coerce.date().optional(),
    cover: image().optional(),    // 关键：可选封面图，Astro 会做优化
    coverAlt: z.string().optional(),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
  }),
});

export const collections = { blog };