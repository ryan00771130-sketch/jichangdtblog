// src/content/config.ts
import { defineCollection, z } from 'astro:content';

const reviews = defineCollection({
  type: 'content',
  schema: z.object({
    providerSlug: z.string(),
    title: z.string(),
    description: z.string(),
    updatedAt: z.string(),
    testSummary: z.string().optional(),
  }),
});

const wiki = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    description: z.string(),
    category: z.enum(['选型精算', '协议科普', '故障排查']),
    updatedAt: z.string(),
    faqs: z
      .array(
        z.object({
          q: z.string(),
          a: z.string(),
        })
      )
      .optional(),
  }),
});

const clients = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    description: z.string(),
    clientSlug: z.string(),
    platforms: z.string(),
    updatedAt: z.string(),
    faqs: z
      .array(
        z.object({
          q: z.string(),
          a: z.string(),
        })
      )
      .optional(),
  }),
});

export const collections = { reviews, wiki, clients };
