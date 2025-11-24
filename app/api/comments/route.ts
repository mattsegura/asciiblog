import { NextRequest } from 'next/server'
import { successResponse, handleError } from '@/lib/api-response'
import { createCommentSchema, commentQuerySchema } from '@/lib/validations/comment'
import prisma from '@/lib/db/client'

// GET /api/comments - Get comments with filters
export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams
    
    // Parse and validate query parameters
    const queryParams = commentQuerySchema.parse({
      postId: searchParams.get('postId') || undefined,
      authorId: searchParams.get('authorId') || undefined,
      approved: searchParams.get('approved') || undefined,
      page: searchParams.get('page') || '1',
      limit: searchParams.get('limit') || '20',
    })

    const skip = (queryParams.page - 1) * queryParams.limit

    const where: any = {
      ...(queryParams.postId && { postId: queryParams.postId }),
      ...(queryParams.authorId && { authorId: queryParams.authorId }),
      ...(queryParams.approved !== undefined && { approved: queryParams.approved }),
    }

    const [comments, total] = await Promise.all([
      prisma.comment.findMany({
        where,
        include: {
          author: {
            select: {
              id: true,
              name: true,
              avatar: true,
            },
          },
          post: {
            select: {
              id: true,
              title: true,
              slug: true,
            },
          },
          replies: {
            include: {
              author: {
                select: {
                  id: true,
                  name: true,
                  avatar: true,
                },
              },
            },
            orderBy: {
              createdAt: 'asc',
            },
          },
        },
        orderBy: {
          createdAt: 'desc',
        },
        skip,
        take: queryParams.limit,
      }),
      prisma.comment.count({ where }),
    ])

    return successResponse(comments, 200, {
      page: queryParams.page,
      limit: queryParams.limit,
      total,
      totalPages: Math.ceil(total / queryParams.limit),
      hasMore: skip + comments.length < total,
    })
  } catch (error) {
    return handleError(error)
  }
}

// POST /api/comments - Create a new comment
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    
    // Validate request body
    const validatedData = createCommentSchema.parse(body)

    // Create comment
    const comment = await prisma.comment.create({
      data: {
        content: validatedData.content,
        post: {
          connect: { id: validatedData.postId },
        },
        author: {
          connect: { id: validatedData.authorId },
        },
        ...(validatedData.parentId && {
          parent: {
            connect: { id: validatedData.parentId },
          },
        }),
      },
      include: {
        author: {
          select: {
            id: true,
            name: true,
            avatar: true,
          },
        },
        post: {
          select: {
            id: true,
            title: true,
            slug: true,
          },
        },
      },
    })

    return successResponse(comment, 201)
  } catch (error) {
    return handleError(error)
  }
}
