'use server'

import { revalidatePath } from 'next/cache'
import prisma from '@/lib/db/client'
import { createCommentSchema, updateCommentSchema } from '@/lib/validations/comment'
import type { CreateCommentInput, UpdateCommentInput } from '@/lib/validations/comment'

// Server action to create a comment
export async function createComment(data: CreateCommentInput) {
  try {
    const validatedData = createCommentSchema.parse(data)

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
      },
    })

    // Get post slug for revalidation
    const post = await prisma.post.findUnique({
      where: { id: validatedData.postId },
      select: { slug: true },
    })

    if (post) {
      revalidatePath(`/posts/${post.slug}`)
    }

    return { success: true, data: comment }
  } catch (error) {
    console.error('Error creating comment:', error)
    return { success: false, error: 'Failed to create comment' }
  }
}

// Server action to update a comment
export async function updateComment(id: string, data: UpdateCommentInput) {
  try {
    const validatedData = updateCommentSchema.parse(data)

    const comment = await prisma.comment.update({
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
            slug: true,
          },
        },
      },
    })

    revalidatePath(`/posts/${comment.post.slug}`)

    return { success: true, data: comment }
  } catch (error) {
    console.error('Error updating comment:', error)
    return { success: false, error: 'Failed to update comment' }
  }
}

// Server action to delete a comment
export async function deleteComment(id: string) {
  try {
    const comment = await prisma.comment.findUnique({
      where: { id },
      include: {
        post: {
          select: { slug: true },
        },
      },
    })

    if (!comment) {
      return { success: false, error: 'Comment not found' }
    }

    await prisma.comment.delete({
      where: { id },
    })

    revalidatePath(`/posts/${comment.post.slug}`)

    return { success: true }
  } catch (error) {
    console.error('Error deleting comment:', error)
    return { success: false, error: 'Failed to delete comment' }
  }
}

// Server action to approve a comment
export async function approveComment(id: string) {
  try {
    const comment = await prisma.comment.update({
      where: { id },
      data: { approved: true },
      include: {
        post: {
          select: { slug: true },
        },
      },
    })

    revalidatePath(`/posts/${comment.post.slug}`)

    return { success: true, data: comment }
  } catch (error) {
    console.error('Error approving comment:', error)
    return { success: false, error: 'Failed to approve comment' }
  }
}

// Server action to reject/unapprove a comment
export async function rejectComment(id: string) {
  try {
    const comment = await prisma.comment.update({
      where: { id },
      data: { approved: false },
      include: {
        post: {
          select: { slug: true },
        },
      },
    })

    revalidatePath(`/posts/${comment.post.slug}`)

    return { success: true, data: comment }
  } catch (error) {
    console.error('Error rejecting comment:', error)
    return { success: false, error: 'Failed to reject comment' }
  }
}
