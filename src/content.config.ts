import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const notes = defineCollection({
    loader: glob({ base: "./src/content/notes", pattern: "**/*.md" }),
    schema: z.object({ 
        title: z.string(),
        heading: z.string(),
        order: z.number().default(0),
        tag: z.string().optional(),
     })
});

export const collections = { notes };
