import { z } from 'zod'

// Subscriber validation schemas
export const createSubscriberSchema = z.object({
  email: z.string().email('Invalid email address').toLowerCase(),
  name: z.string().min(1).max(100).optional(),
})

export const updateSubscriberSchema = z.object({
  name: z.string().min(1).max(100).optional(),
  status: z.enum(['active', 'unsubscribed']).optional(),
})

export const unsubscribeSchema = z.object({
  token: z.string().min(1, 'Unsubscribe token is required'),
})

// Type exports
export type CreateSubscriberInput = z.infer<typeof createSubscriberSchema>
export type UpdateSubscriberInput = z.infer<typeof updateSubscriberSchema>
export type UnsubscribeInput = z.infer<typeof unsubscribeSchema>
