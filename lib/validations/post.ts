import { z } from 'zod'

// Post validation schemas
export const createPostSchema = z.object({
  title: z.string().min(1, 'Title is required').max(200, 'Title must be less than 200 characters'),
  slug: z
    .string()
    .min(1, 'Slug is required')
    .max(200, 'Slug must be less than 200 characters')
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, 'Slug must be lowercase with hyphens only'),
  content: z.string().min(1, 'Content is required'),
  excerpt: z.string().max(500, 'Excerpt must be less than 500 characters').optional(),
  coverImage: z.string().url('Cover image must be a valid URL').optional(),
  published: z.boolean().default(false),
  publishedAt: z.string().datetime().optional().nullable(),
  authorId: z.string().cuid('Invalid author ID'),
  categoryIds: z.array(z.string().cuid()).optional().default([]),
  tagIds: z.array(z.string().cuid()).optional().default([]),
  readingTime: z.number().int().positive().optional(),
})

export const updatePostSchema = z.object({
  title: z.string().min(1).max(200).optional(),
  slug: z
    .string()
    .min(1)
    .max(200)
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/)
    .optional(),
  content: z.string().min(1).optional(),
  excerpt: z.string().max(500).optional(),
  coverImage: z.string().url().optional().nullable(),
  published: z.boolean().optional(),
  publishedAt: z.string().datetime().optional().nullable(),
  categoryIds: z.array(z.string().cuid()).optional(),
  tagIds: z.array(z.string().cuid()).optional(),
  readingTime: z.number().int().positive().optional(),
})

export const postQuerySchema = z.object({
  page: z.coerce.number().int().positive().default(1),
  limit: z.coerce.number().int().positive().max(100).default(10),
  categorySlug: z.string().optional(),
  tagSlug: z.string().optional(),
  authorId: z.string().cuid().optional(),
  search: z.string().optional(),
  published: z.coerce.boolean().optional(),
})

// Type exports
export type CreatePostInput = z.infer<typeof createPostSchema>
export type UpdatePostInput = z.infer<typeof updatePostSchema>
export type PostQueryInput = z.infer<typeof postQuerySchema>
