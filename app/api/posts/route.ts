import { NextRequest } from 'next/server'
import { successResponse, errorResponse, handleError } from '@/lib/api-response'
import { createPostSchema, postQuerySchema } from '@/lib/validations/post'
import { getPublishedPosts } from '@/lib/db/queries'
import prisma from '@/lib/db/client'

// GET /api/posts - Get all posts with pagination and filters
export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams
    
    // Parse and validate query parameters
    const queryParams = postQuerySchema.parse({
      page: searchParams.get('page') || '1',
      limit: searchParams.get('limit') || '10',
      categorySlug: searchParams.get('categorySlug') || undefined,
      tagSlug: searchParams.get('tagSlug') || undefined,
      authorId: searchParams.get('authorId') || undefined,
      search: searchParams.get('search') || undefined,
      published: searchParams.get('published') || undefined,
    })

    // If published filter is explicitly set, use it; otherwise default to true for public API
    const published = queryParams.published !== undefined ? queryParams.published : true

    const result = await getPublishedPosts({
      page: queryParams.page,
      limit: queryParams.limit,
      categorySlug: queryParams.categorySlug,
      tagSlug: queryParams.tagSlug,
      authorId: queryParams.authorId,
      search: queryParams.search,
    })

    return successResponse(result.posts, 200, result.pagination)
  } catch (error) {
    return handleError(error)
  }
}

// POST /api/posts - Create a new post
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    
    // Validate request body
    const validatedData = createPostSchema.parse(body)

    // Create post with relations
    const post = await prisma.post.create({
      data: {
        title: validatedData.title,
        slug: validatedData.slug,
        content: validatedData.content,
        excerpt: validatedData.excerpt,
        coverImage: validatedData.coverImage,
        published: validatedData.published,
        publishedAt: validatedData.publishedAt ? new Date(validatedData.publishedAt) : null,
        readingTime: validatedData.readingTime,
        author: {
          connect: { id: validatedData.authorId },
        },
        // Connect categories
        ...(validatedData.categoryIds && validatedData.categoryIds.length > 0 && {
          categories: {
            create: validatedData.categoryIds.map((categoryId) => ({
              category: {
                connect: { id: categoryId },
              },
            })),
          },
        }),
        // Connect tags
        ...(validatedData.tagIds && validatedData.tagIds.length > 0 && {
          tags: {
            create: validatedData.tagIds.map((tagId) => ({
              tag: {
                connect: { id: tagId },
              },
            })),
          },
        }),
      },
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

    return successResponse(post, 201)
  } catch (error) {
    return handleError(error)
  }
}
