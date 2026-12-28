import { defineCollection, reference } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { categoryIds } from './data/categories';

// Одна работа = одна папка в src/content/works: index.md и фотографии рядом.
const works = defineCollection({
  loader: glob({
    pattern: '*/index.md',
    base: './src/content/works',
    generateId: ({ entry }) => entry.split('/')[0]!,
  }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      subtitle: z.string(),
      category: z.enum(categoryIds),
      /** Порядок внутри группы: меньше — выше. */
      order: z.number(),
      scale: z.string().optional(),
      size: z.string().optional(),
      duration: z.string().optional(),
      materials: z.array(z.string()).default([]),
      technique: z.string().optional(),
      technologies: z.array(z.string()).default([]),
      /** Если масштаб ещё не подтверждён: пояснение попадёт в красную рамку. */
      scaleNote: z.string().optional(),
      /** Первое фото — обложка. */
      photos: z.array(z.object({ src: image(), caption: z.string() })).min(1),
    }),
});

const services = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/services' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      order: z.number(),
      photo: z.object({ src: image(), caption: z.string() }).optional(),
      /** Папка работы, на которую ведёт подпись под фото. */
      work: reference('works').optional(),
    }),
});

export const collections = { works, services };
