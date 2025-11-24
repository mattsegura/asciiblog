import { NextRequest } from 'next/server'
import { successResponse, errorResponse, handleError } from '@/lib/api-response'
import { updateCommentSchema } from '@/lib/validations/comment'
import prisma from '@/lib/db/client'

type RouteContext = {
  params: Promise<{ id: string }>
}

// GET /api/comments/[id] - Get a single comment by ID
export async function GET(request: NextRequest, context: RouteContext) {
  try {
    const { id } = await context.params

    const comment = await prisma.comment.findUnique({
      where: { id },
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
    })

    if (!comment) {
      return errorResponse('Comment not found', 404, 'NOT_FOUND')
    }

    return successResponse(comment)
  } catch (error) {
    return handleError(error)
  }
}

// PUT /api/comments/[id] - Update a comment
export async function PUT(request: NextRequest, context: RouteContext) {
  try {
    const { id } = await context.params
    const body = await request.json()

    // Validate request body
    const validatedData = updateCommentSchema.parse(body)

    // Check if comment exists
    const existingComment = await prisma.comment.findUnique({
      where: { id },
    })

    if (!existingComment) {
      return errorResponse('Comment not found', 404, 'NOT_FOUND')
    }

    // Update comment
    const updatedComment = await prisma.comment.update({
      where: { id },
      data: validatedData,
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

    return successResponse(updatedComment)
  } catch (error) {
    return handleError(error)
  }
}

// DELETE /api/comments/[id] - Delete a comment
export async function DELETE(request: NextRequest, context: RouteContext) {
  try {
    const { id } = await context.params

    // Check if comment exists
    const existingComment = await prisma.comment.findUnique({
      where: { id },
    })

    if (!existingComment) {
      return errorResponse('Comment not found', 404, 'NOT_FOUND')
    }

    // Delete comment (cascade will handle replies)
    await prisma.comment.delete({
      where: { id },
    })

    return successResponse({ message: 'Comment deleted successfully' })
  } catch (error) {
    return handleError(error)
  }
}
