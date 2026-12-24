import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/** One file per date, named like 2026-12-22.mdx. The name is the date shown on the page. */
const changelog = defineCollection({
    loader: glob({ pattern: '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9].mdx', base: './src/content/changelog' }),
    schema: ({ image }) =>
        z.object({
            title: z.string(),
            summary: z.string(),
            screen: z.object({ image: image(), alt: z.string() }).optional(),
        }),
});

export const collections = { changelog };
