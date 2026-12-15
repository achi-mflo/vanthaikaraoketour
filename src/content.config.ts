import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const routes = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/routes' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    locale: z.enum(['th', 'en']),
    routeSlug: z.string(),
    duration: z.string(),
    highlights: z.array(z.string()),
    image: z.string(),
    order: z.number().default(0),
    seoTitle: z.string(),
    seoDescription: z.string(),
  }),
});

export const collections = { routes };
