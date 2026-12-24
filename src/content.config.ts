import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { defineCollection } from 'astro:content';

/** One file per date, named like 2026-12-22.md. The name is the date shown on the page. */
const changelog = defineCollection({
    loader: glob({ pattern: '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9].md', base: './src/content/changelog' }),
    schema: ({ image }) =>
        z.object({
            title: z.string(),
            summary: z.string(),
            screen: z.object({ image: image(), alt: z.string() }).optional(),
        }),
});

/** One file per policy and language, such as en/terms.md and bn/terms.md. */
const legal = defineCollection({
    loader: glob({ pattern: '{en,bn}/*.md', base: './src/content/legal' }),
    schema: z.object({
        title: z.string(),
        /** For search engines, so only the English files need it. */
        description: z.string().optional(),
        summary: z.string(),
        lastUpdated: z.coerce.date(),
    }),
});

export const collections = { changelog, legal };
