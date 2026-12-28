import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projects = defineCollection({
  loader: glob({ base: './src/content/projects', pattern: '**/*.md' }),
  schema: ({ image }) => z.object({
    title: z.string().min(1).max(120),
    description: z.string().min(1).max(240),
    pubDate: z.coerce.date(),
    discipline: z.string().trim().min(1).max(80).optional(),
    client: z.string().trim().min(1).max(120).optional(),
    featured: z.boolean().default(true),
    draft: z.boolean().default(false),
    coverImage: z.string().startsWith('/images/').or(image()).optional(),
    coverImageAlt: z.string().trim().min(1).max(240).optional(),
    coverImageCaption: z.string().trim().min(1).max(240).optional(),
  }).refine(({ coverImage, coverImageAlt }) => !coverImage || coverImageAlt, {
    path: ['coverImageAlt'],
    message: 'Describe the cover image.',
  }),
});

const journal = defineCollection({
  loader: glob({ base: './src/content/journal', pattern: '**/*.md' }),
  schema: ({ image }) => z.object({
    title: z.string().min(1).max(100),
    description: z.string().max(180).optional(),
    pubDate: z.coerce.date(),
    draft: z.boolean().default(false),
    category: z.enum(['Process', 'Materials', 'Field notes']).default('Process'),
    tags: z.array(z.string()).default([]),
    heroImage: image().optional(),
    heroImageAlt: z.string().trim().min(1).max(240).optional(),
  }).refine(({ heroImage, heroImageAlt }) => !heroImage || heroImageAlt, {
    path: ['heroImageAlt'],
    message: 'Describe the journal image.',
  }),
});

export const collections = { projects, journal };
