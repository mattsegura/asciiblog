import { NextRequest } from 'next/server'
import { successResponse, errorResponse, handleError } from '@/lib/api-response'
import { createSubscriberSchema } from '@/lib/validations/subscriber'
import prisma from '@/lib/db/client'

// POST /api/subscribers - Create a new subscriber
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    
    // Validate request body
    const validatedData = createSubscriberSchema.parse(body)

    // Check if subscriber already exists
    const existingSubscriber = await prisma.subscriber.findUnique({
      where: { email: validatedData.email },
    })

    if (existingSubscriber) {
      // If they previously unsubscribed, reactivate them
      if (existingSubscriber.status === 'unsubscribed') {
        const reactivatedSubscriber = await prisma.subscriber.update({
          where: { email: validatedData.email },
          data: {
            status: 'active',
            name: validatedData.name || existingSubscriber.name,
            subscribedAt: new Date(),
            unsubscribedAt: null,
          },
        })
        return successResponse(
          { 
            message: 'Successfully resubscribed!',
            subscriber: reactivatedSubscriber 
          }, 
          200
        )
      }
      
      // Already subscribed
      return errorResponse(
        'This email is already subscribed to our newsletter',
        409,
        'ALREADY_SUBSCRIBED'
      )
    }

    // Create new subscriber
    const subscriber = await prisma.subscriber.create({
      data: {
        email: validatedData.email,
        name: validatedData.name,
      },
    })

    return successResponse(
      { 
        message: 'Successfully subscribed to the newsletter!',
        subscriber 
      }, 
      201
    )
  } catch (error) {
    return handleError(error)
  }
}

// GET /api/subscribers - Get all subscribers (admin endpoint)
export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams
    const page = parseInt(searchParams.get('page') || '1')
    const limit = parseInt(searchParams.get('limit') || '50')
    const status = searchParams.get('status') || undefined

    const skip = (page - 1) * limit

    // Build where clause
    const where = status ? { status } : {}

    // Get total count
    const total = await prisma.subscriber.count({ where })

    // Get subscribers
    const subscribers = await prisma.subscriber.findMany({
      where,
      skip,
      take: limit,
      orderBy: {
        subscribedAt: 'desc',
      },
      select: {
        id: true,
        email: true,
        name: true,
        status: true,
        subscribedAt: true,
        unsubscribedAt: true,
        createdAt: true,
      },
    })

    const totalPages = Math.ceil(total / limit)

    return successResponse(subscribers, 200, {
      page,
      limit,
      total,
      totalPages,
      hasMore: page < totalPages,
    })
  } catch (error) {
    return handleError(error)
  }
}
