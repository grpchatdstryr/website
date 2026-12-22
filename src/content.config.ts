import { defineCollection } from 'astro:content';
import { file, glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { tagIds } from './data/tags';

const tagList = z.array(z.enum(tagIds));

export const collections = {
  projects: defineCollection({
    loader: glob({ pattern: '*.md', base: './src/content/projects' }),
    schema: z.object({
      order: z.number(),
      title: z.string(),
      line: z.string(),
      image: z.string(),
      alt: z.string(),
      width: z.number(),
      height: z.number(),
      updated: z.string().regex(/^\d{4}-\d{2}$/),
      diagram: z.boolean().default(false),
      tags: tagList,
      tools: z.array(z.string()),
      links: z.array(z.object({ label: z.string(), url: z.url() })),
    }),
  }),
  jobs: defineCollection({
    loader: glob({ pattern: '*.md', base: './src/content/jobs' }),
    schema: z.object({
      order: z.number(),
      title: z.string(),
      company: z.string(),
      url: z.url(),
      place: z.string(),
      start: z.string().nullish(),
      end: z.string(),
      tags: tagList,
      todo: z.string().optional(),
    }),
  }),
  certs: defineCollection({
    loader: file('./src/content/certs.yaml'),
    schema: z.object({
      name: z.string(),
      order: z.number(),
      issuer: z.string(),
      date: z.string().regex(/^\d{4}-\d{2}$/),
      tags: tagList,
      verify: z.url(),
    }),
  }),
  tools: defineCollection({
    loader: file('./src/content/tools.yaml'),
    schema: z.object({ tools: z.array(z.string()) }),
  }),
};
