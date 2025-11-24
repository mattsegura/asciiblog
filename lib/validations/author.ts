import { z } from 'zod'

// Author validation schemas
export const createAuthorSchema = z.object({
  name: z.string().min(1, 'Name is required').max(100, 'Name must be less than 100 characters'),
  email: z.string().email('Invalid email address'),
  bio: z.string().max(1000, 'Bio must be less than 1000 characters').optional(),
  avatar: z.string().url('Avatar must be a valid URL').optional(),
  socialLinks: z
    .object({
      twitter: z.string().url().optional(),
      github: z.string().url().optional(),
      linkedin: z.string().url().optional(),
      website: z.string().url().optional(),
    })
    .optional(),
})

export const updateAuthorSchema = z.object({
  name: z.string().min(1).max(100).optional(),
  email: z.string().email().optional(),
  bio: z.string().max(1000).optional(),
  avatar: z.string().url().optional().nullable(),
  socialLinks: z
    .object({
      twitter: z.string().url().optional(),
      github: z.string().url().optional(),
      linkedin: z.string().url().optional(),
      website: z.string().url().optional(),
    })
    .optional(),
})

// Type exports
export type CreateAuthorInput = z.infer<typeof createAuthorSchema>
export type UpdateAuthorInput = z.infer<typeof updateAuthorSchema>
