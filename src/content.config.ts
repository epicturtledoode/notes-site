import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const notes = defineCollection({
    loader: glob({ base: "./src/content/notes", pattern: "**/*.md" }),
    schema: z.object({ 
        title: z.string(),
        heading: z.string(),
        subject: z.string(),
        order: z.number().default(0),
     })
});

const reviews = defineCollection({
    loader: glob({ base: "./src/content/reviews", pattern: "**/*.md"}),
    schema: ({ image }) =>
        z.object({
            title: z.string(),
            poster: image(),
        }),
});
export const collections = { notes, reviews };
