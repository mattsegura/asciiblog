import { NextRequest } from 'next/server'
import { successResponse, errorResponse, handleError } from '@/lib/api-response'
import { updateTagSchema } from '@/lib/validations/tag'
import prisma from '@/lib/db/client'

type RouteContext = {
  params: Promise<{ id: string }>
}

// GET /api/tags/[id] - Get a single tag by ID
export async function GET(request: NextRequest, context: RouteContext) {
  try {
    const { id } = await context.params

    const tag = await prisma.tag.findUnique({
      where: { id },
      include: {
        _count: {
          select: {
            posts: true,
          },
        },
      },
    })

    if (!tag) {
      return errorResponse('Tag not found', 404, 'NOT_FOUND')
    }

    return successResponse(tag)
  } catch (error) {
    return handleError(error)
  }
}

// PUT /api/tags/[id] - Update a tag
export async function PUT(request: NextRequest, context: RouteContext) {
  try {
    const { id } = await context.params
    const body = await request.json()

    // Validate request body
    const validatedData = updateTagSchema.parse(body)

    // Check if tag exists
    const existingTag = await prisma.tag.findUnique({
      where: { id },
    })

    if (!existingTag) {
      return errorResponse('Tag not found', 404, 'NOT_FOUND')
    }

    // Update tag
    const updatedTag = await prisma.tag.update({
      where: { id },
      data: validatedData,
    })

    return successResponse(updatedTag)
  } catch (error) {
    return handleError(error)
  }
}

// DELETE /api/tags/[id] - Delete a tag
export async function DELETE(request: NextRequest, context: RouteContext) {
  try {
    const { id } = await context.params

    // Check if tag exists
    const existingTag = await prisma.tag.findUnique({
      where: { id },
    })

    if (!existingTag) {
      return errorResponse('Tag not found', 404, 'NOT_FOUND')
    }

    // Delete tag
    await prisma.tag.delete({
      where: { id },
    })

    return successResponse({ message: 'Tag deleted successfully' })
  } catch (error) {
    return handleError(error)
  }
}
