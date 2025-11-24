import { NextRequest } from 'next/server'
import { successResponse, errorResponse, handleError } from '@/lib/api-response'
import { unsubscribeSchema } from '@/lib/validations/subscriber'
import prisma from '@/lib/db/client'

// POST /api/subscribers/unsubscribe - Unsubscribe using token
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    
    // Validate request body
    const validatedData = unsubscribeSchema.parse(body)

    // Find subscriber by token
    const subscriber = await prisma.subscriber.findUnique({
      where: { unsubscribeToken: validatedData.token },
    })

    if (!subscriber) {
      return errorResponse('Invalid unsubscribe token', 404, 'NOT_FOUND')
    }

    if (subscriber.status === 'unsubscribed') {
      return errorResponse('Already unsubscribed', 400, 'ALREADY_UNSUBSCRIBED')
    }

    // Update subscriber status
    const updatedSubscriber = await prisma.subscriber.update({
      where: { unsubscribeToken: validatedData.token },
      data: {
        status: 'unsubscribed',
        unsubscribedAt: new Date(),
      },
    })

    return successResponse(
      { 
        message: 'Successfully unsubscribed from the newsletter',
        subscriber: updatedSubscriber 
      }, 
      200
    )
  } catch (error) {
    return handleError(error)
  }
}
