import { NextRequest } from 'next/server'
import { successResponse, handleError } from '@/lib/api-response'
import { createTagSchema } from '@/lib/validations/tag'
import { getTags } from '@/lib/db/queries'
import prisma from '@/lib/db/client'

// GET /api/tags - Get all tags
export async function GET(request: NextRequest) {
  try {
    const tags = await getTags()
    return successResponse(tags)
  } catch (error) {
    return handleError(error)
  }
}

// POST /api/tags - Create a new tag
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    
    // Validate request body
    const validatedData = createTagSchema.parse(body)

    // Create tag
    const tag = await prisma.tag.create({
      data: validatedData,
    })

    return successResponse(tag, 201)
  } catch (error) {
    return handleError(error)
  }
}
