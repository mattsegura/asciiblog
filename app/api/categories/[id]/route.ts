import { NextRequest } from 'next/server'
import { successResponse, errorResponse, handleError } from '@/lib/api-response'
import { updateCategorySchema } from '@/lib/validations/category'
import prisma from '@/lib/db/client'

type RouteContext = {
  params: Promise<{ id: string }>
}

// GET /api/categories/[id] - Get a single category by ID
export async function GET(request: NextRequest, context: RouteContext) {
  try {
    const { id } = await context.params

    const category = await prisma.category.findUnique({
      where: { id },
      include: {
        _count: {
          select: {
            posts: true,
          },
        },
      },
    })

    if (!category) {
      return errorResponse('Category not found', 404, 'NOT_FOUND')
    }

    return successResponse(category)
  } catch (error) {
    return handleError(error)
  }
}

// PUT /api/categories/[id] - Update a category
export async function PUT(request: NextRequest, context: RouteContext) {
  try {
    const { id } = await context.params
    const body = await request.json()

    // Validate request body
    const validatedData = updateCategorySchema.parse(body)

    // Check if category exists
    const existingCategory = await prisma.category.findUnique({
      where: { id },
    })

    if (!existingCategory) {
      return errorResponse('Category not found', 404, 'NOT_FOUND')
    }

    // Update category
    const updatedCategory = await prisma.category.update({
      where: { id },
      data: validatedData,
    })

    return successResponse(updatedCategory)
  } catch (error) {
    return handleError(error)
  }
}

// DELETE /api/categories/[id] - Delete a category
export async function DELETE(request: NextRequest, context: RouteContext) {
  try {
    const { id } = await context.params

    // Check if category exists
    const existingCategory = await prisma.category.findUnique({
      where: { id },
    })

    if (!existingCategory) {
      return errorResponse('Category not found', 404, 'NOT_FOUND')
    }

    // Delete category
    await prisma.category.delete({
      where: { id },
    })

    return successResponse({ message: 'Category deleted successfully' })
  } catch (error) {
    return handleError(error)
  }
}
