import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Blog posts: one Markdown file each, in src/content/blog/en/ or src/content/blog/es/.
// A translation is a file with the same name in the other language's folder.
const blog = defineCollection({
  loader: glob({ pattern: '{en,es}/**/*.md', base: './src/content/blog' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      /** One or two sentences, shown under the title and on the post's card */
      description: z.string(),
      date: z.coerce.date(),
      topic: z.enum(['animal-feed', 'fish-feed', 'cactus-snacks', 'land-restoration', 'projects', 'company']),
      /** The post's photo, at the top of the post and on its card */
      image: image(),
      imageAlt: z.string(),
      /** What the photo shows, and where */
      imageCaption: z.string().optional(),
      /** The newest featured post gets the big card on the blog's first page */
      featured: z.boolean().default(false),
      author: z.string().optional(),
      /** A solution line to link at the end of the post */
      related: z.enum(['animal', 'fish', 'snacks', 'land']).optional(),
      /** Drafts show in development and on preview builds, never on alidez.com */
      draft: z.boolean().default(false),
    }),
});

export const collections = { blog };
