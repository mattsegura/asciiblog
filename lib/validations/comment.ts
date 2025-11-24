import { z } from 'zod'

// Comment validation schemas
export const createCommentSchema = z.object({
  content: z
    .string()
    .min(1, 'Comment content is required')
    .max(2000, 'Comment must be less than 2000 characters'),
  postId: z.string().cuid('Invalid post ID'),
  authorId: z.string().cuid('Invalid author ID'),
  parentId: z.string().cuid('Invalid parent comment ID').optional().nullable(),
})

export const updateCommentSchema = z.object({
  content: z.string().min(1).max(2000).optional(),
  approved: z.boolean().optional(),
})

export const commentQuerySchema = z.object({
  postId: z.string().cuid().optional(),
  authorId: z.string().cuid().optional(),
  approved: z.coerce.boolean().optional(),
  page: z.coerce.number().int().positive().default(1),
  limit: z.coerce.number().int().positive().max(100).default(20),
})

// Type exports
export type CreateCommentInput = z.infer<typeof createCommentSchema>
export type UpdateCommentInput = z.infer<typeof updateCommentSchema>
export type CommentQueryInput = z.infer<typeof commentQuerySchema>
