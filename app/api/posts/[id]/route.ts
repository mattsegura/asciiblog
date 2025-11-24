import { NextRequest } from 'next/server'
import { successResponse, errorResponse, handleError } from '@/lib/api-response'
import { updatePostSchema } from '@/lib/validations/post'
import { getPostById } from '@/lib/db/queries'
import prisma from '@/lib/db/client'

type RouteContext = {
  params: Promise<{ id: string }>
}

// GET /api/posts/[id] - Get a single post by ID
export async function GET(request: NextRequest, context: RouteContext) {
  try {
    const { id } = await context.params

    const post = await getPostById(id)

    if (!post) {
      return errorResponse('Post not found', 404, 'NOT_FOUND')
    }

    return successResponse(post)
  } catch (error) {
    return handleError(error)
  }
}

// PUT /api/posts/[id] - Update a post
export async function PUT(request: NextRequest, context: RouteContext) {
  try {
    const { id } = await context.params
    const body = await request.json()

    // Validate request body
    const validatedData = updatePostSchema.parse(body)

    // Check if post exists
    const existingPost = await prisma.post.findUnique({
      where: { id },
    })

    if (!existingPost) {
      return errorResponse('Post not found', 404, 'NOT_FOUND')
    }

    // Prepare update data
    const updateData: any = {
      ...(validatedData.title && { title: validatedData.title }),
      ...(validatedData.slug && { slug: validatedData.slug }),
      ...(validatedData.content && { content: validatedData.content }),
      ...(validatedData.excerpt !== undefined && { excerpt: validatedData.excerpt }),
      ...(validatedData.coverImage !== undefined && { coverImage: validatedData.coverImage }),
      ...(validatedData.published !== undefined && { published: validatedData.published }),
      ...(validatedData.publishedAt !== undefined && {
        publishedAt: validatedData.publishedAt ? new Date(validatedData.publishedAt) : null,
      }),
      ...(validatedData.readingTime !== undefined && { readingTime: validatedData.readingTime }),
    }

    // Handle category updates
    if (validatedData.categoryIds) {
      // Delete existing categories and create new ones
      await prisma.postCategory.deleteMany({
        where: { postId: id },
      })

      if (validatedData.categoryIds.length > 0) {
        updateData.categories = {
          create: validatedData.categoryIds.map((categoryId) => ({
            category: {
              connect: { id: categoryId },
            },
          })),
        }
      }
    }

    // Handle tag updates
    if (validatedData.tagIds) {
      // Delete existing tags and create new ones
      await prisma.postTag.deleteMany({
        where: { postId: id },
      })

      if (validatedData.tagIds.length > 0) {
        updateData.tags = {
          create: validatedData.tagIds.map((tagId) => ({
            tag: {
              connect: { id: tagId },
            },
          })),
        }
      }
    }

    // Update post
    const updatedPost = await prisma.post.update({
      where: { id },
      data: updateData,
      include: {
        author: {
          select: {
            id: true,
            name: true,
            email: true,
            avatar: true,
          },
        },
        categories: {
          include: {
            category: true,
          },
        },
        tags: {
          include: {
            tag: true,
          },
        },
      },
    })

    return successResponse(updatedPost)
  } catch (error) {
    return handleError(error)
  }
}

// DELETE /api/posts/[id] - Delete a post
export async function DELETE(request: NextRequest, context: RouteContext) {
  try {
    const { id } = await context.params

    // Check if post exists
    const existingPost = await prisma.post.findUnique({
      where: { id },
    })

    if (!existingPost) {
      return errorResponse('Post not found', 404, 'NOT_FOUND')
    }

    // Delete post (cascade will handle related records)
    await prisma.post.delete({
      where: { id },
    })

    return successResponse({ message: 'Post deleted successfully' })
  } catch (error) {
    return handleError(error)
  }
}
