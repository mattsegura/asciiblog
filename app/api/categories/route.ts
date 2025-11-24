import { NextRequest } from 'next/server'
import { successResponse, handleError } from '@/lib/api-response'
import { createCategorySchema } from '@/lib/validations/category'
import { getCategories } from '@/lib/db/queries'
import prisma from '@/lib/db/client'

// GET /api/categories - Get all categories
export async function GET(request: NextRequest) {
  try {
    const categories = await getCategories()
    return successResponse(categories)
  } catch (error) {
    return handleError(error)
  }
}

// POST /api/categories - Create a new category
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    
    // Validate request body
    const validatedData = createCategorySchema.parse(body)

    // Create category
    const category = await prisma.category.create({
      data: validatedData,
    })

    return successResponse(category, 201)
  } catch (error) {
    return handleError(error)
  }
}
