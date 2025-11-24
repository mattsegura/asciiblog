'use server'

import { revalidatePath } from 'next/cache'
import prisma from '@/lib/db/client'
import { createPostSchema, updatePostSchema } from '@/lib/validations/post'
import type { CreatePostInput, UpdatePostInput } from '@/lib/validations/post'

// Server action to create a post
export async function createPost(data: CreatePostInput) {
  try {
    const validatedData = createPostSchema.parse(data)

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
        ...(validatedData.categoryIds && validatedData.categoryIds.length > 0 && {
          categories: {
            create: validatedData.categoryIds.map((categoryId) => ({
              category: {
                connect: { id: categoryId },
              },
            })),
          },
        }),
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
        author: true,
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

    revalidatePath('/posts')
    revalidatePath(`/posts/${post.slug}`)

    return { success: true, data: post }
  } catch (error) {
    console.error('Error creating post:', error)
    return { success: false, error: 'Failed to create post' }
  }
}

// Server action to update a post
export async function updatePost(id: string, data: UpdatePostInput) {
  try {
    const validatedData = updatePostSchema.parse(data)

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

    const post = await prisma.post.update({
      where: { id },
      data: updateData,
      include: {
        author: true,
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

    revalidatePath('/posts')
    revalidatePath(`/posts/${post.slug}`)

    return { success: true, data: post }
  } catch (error) {
    console.error('Error updating post:', error)
    return { success: false, error: 'Failed to update post' }
  }
}

// Server action to delete a post
export async function deletePost(id: string) {
  try {
    const post = await prisma.post.findUnique({
      where: { id },
      select: { slug: true },
    })

    if (!post) {
      return { success: false, error: 'Post not found' }
    }

    await prisma.post.delete({
      where: { id },
    })

    revalidatePath('/posts')
    revalidatePath(`/posts/${post.slug}`)

    return { success: true }
  } catch (error) {
    console.error('Error deleting post:', error)
    return { success: false, error: 'Failed to delete post' }
  }
}

// Server action to publish/unpublish a post
export async function togglePostPublished(id: string) {
  try {
    const post = await prisma.post.findUnique({
      where: { id },
      select: { published: true, slug: true },
    })

    if (!post) {
      return { success: false, error: 'Post not found' }
    }

    const updatedPost = await prisma.post.update({
      where: { id },
      data: {
        published: !post.published,
        publishedAt: !post.published ? new Date() : null,
      },
    })

    revalidatePath('/posts')
    revalidatePath(`/posts/${post.slug}`)

    return { success: true, data: updatedPost }
  } catch (error) {
    console.error('Error toggling post published status:', error)
    return { success: false, error: 'Failed to toggle post published status' }
  }
}
