'use server'

import prisma from '@/lib/db/client'
import { createSubscriberSchema, type CreateSubscriberInput } from '@/lib/validations/subscriber'
import { revalidatePath } from 'next/cache'

export type SubscribeResult = {
  success: boolean
  message: string
  error?: string
}

export async function subscribeToNewsletter(
  data: CreateSubscriberInput
): Promise<SubscribeResult> {
  try {
    // Validate input
    const validatedData = createSubscriberSchema.parse(data)

    // Check if subscriber already exists
    const existingSubscriber = await prisma.subscriber.findUnique({
      where: { email: validatedData.email },
    })

    if (existingSubscriber) {
      // If they previously unsubscribed, reactivate them
      if (existingSubscriber.status === 'unsubscribed') {
        await prisma.subscriber.update({
          where: { email: validatedData.email },
          data: {
            status: 'active',
            name: validatedData.name || existingSubscriber.name,
            subscribedAt: new Date(),
            unsubscribedAt: null,
          },
        })
        
        revalidatePath('/')
        
        return {
          success: true,
          message: 'Welcome back! You have been resubscribed to our newsletter.',
        }
      }
      
      // Already subscribed
      return {
        success: false,
        message: 'This email is already subscribed to our newsletter.',
        error: 'ALREADY_SUBSCRIBED',
      }
    }

    // Create new subscriber
    await prisma.subscriber.create({
      data: {
        email: validatedData.email,
        name: validatedData.name,
      },
    })

    revalidatePath('/')

    return {
      success: true,
      message: 'Thank you for subscribing! You will receive updates about new blog posts.',
    }
  } catch (error) {
    console.error('Subscribe error:', error)
    
    if (error instanceof Error) {
      return {
        success: false,
        message: 'Failed to subscribe. Please try again.',
        error: error.message,
      }
    }
    
    return {
      success: false,
      message: 'An unexpected error occurred. Please try again.',
      error: 'UNKNOWN_ERROR',
    }
  }
}

export async function getSubscriberCount(): Promise<number> {
  try {
    const count = await prisma.subscriber.count({
      where: { status: 'active' },
    })
    return count
  } catch (error) {
    console.error('Error getting subscriber count:', error)
    return 0
  }
}
