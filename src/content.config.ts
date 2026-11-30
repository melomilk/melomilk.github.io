import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob, file } from 'astro/loaders';

const papers = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/papers' }),
  schema: z.object({
    title: z.string(),
    authors: z.string(),
    year: z.number(),
    venue: z.string().optional(),
    url: z.string().url(),
    code: z.string().url().optional(),
    theme: z.string(),
    project: z.string().optional(),      // file name of a project, e.g. "kazakh-names"
    added: z.coerce.date(),
    why: z.string(),                     // one line: why it's on the list
    question: z.string().optional(),     // what the paper asks
    contributes: z.string().optional(),  // what the paper adds
    featured: z.number().optional(),     // 1-5 puts it in the "Start here" path
  }),
});

const ideas = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/ideas' }),
  schema: z.object({
    title: z.string(),
    added: z.coerce.date(),
    status: z.enum(['raw', 'exploring', 'project', 'dropped']),
    project: z.string().optional(),
    tags: z.array(z.string()).default([]),
  }),
});

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    status: z.enum(['active', 'paused', 'done']),
    summary: z.string(),
    started: z.coerce.date(),
    order: z.number().default(99),
  }),
});

const reading = defineCollection({
  loader: file('./src/content/reading-list.yaml'),
  schema: z.object({
    title: z.string(),
    url: z.string().url(),
    theme: z.string(),
    comment: z.string().optional(),
  }),
});

export const collections = { papers, ideas, projects, reading };
