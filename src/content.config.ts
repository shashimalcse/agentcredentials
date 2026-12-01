import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { topicIds } from './data/topics';
import { seriesIds } from './data/series';

const writing = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/writing' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    kind: z.enum(['Essay', 'Explainer', 'Comparison', 'Notes']),
    /** One of the topics in src/data/topics.ts. */
    topic: z.enum(topicIds),
    /** Position in the topic's "Read in order" list. Lower comes first. */
    order: z.number().optional(),
    /** One of the series in src/data/series.ts, if the article is part of one. */
    series: z.enum(seriesIds).optional(),
    /** The article's part number in its series. */
    part: z.number().int().positive().optional(),
    date: z.coerce.date(),
    /** Drafts render in `astro dev` only. */
    draft: z.boolean().default(false),
  }),
});

const learn = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/learn' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    topic: z.string(),
    order: z.number(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { writing, learn };
