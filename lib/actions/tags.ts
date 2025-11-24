'use server'

import { revalidatePath } from 'next/cache'
import prisma from '@/lib/db/client'
import { createTagSchema, updateTagSchema } from '@/lib/validations/tag'
import type { CreateTagInput, UpdateTagInput } from '@/lib/validations/tag'

// Server action to create a tag
export async function createTag(data: CreateTagInput) {
  try {
    const validatedData = createTagSchema.parse(data)

    const tag = await prisma.tag.create({
      data: validatedData,
    })

    revalidatePath('/tags')

    return { success: true, data: tag }
  } catch (error) {
    console.error('Error creating tag:', error)
    return { success: false, error: 'Failed to create tag' }
  }
}

// Server action to update a tag
export async function updateTag(id: string, data: UpdateTagInput) {
  try {
    const validatedData = updateTagSchema.parse(data)

    const tag = await prisma.tag.update({
      where: { id },
      data: validatedData,
    })

    revalidatePath('/tags')
    revalidatePath(`/tags/${tag.slug}`)

    return { success: true, data: tag }
  } catch (error) {
    console.error('Error updating tag:', error)
    return { success: false, error: 'Failed to update tag' }
  }
}

// Server action to delete a tag
export async function deleteTag(id: string) {
  try {
    const tag = await prisma.tag.findUnique({
      where: { id },
      select: { slug: true },
    })

    if (!tag) {
      return { success: false, error: 'Tag not found' }
    }

    await prisma.tag.delete({
      where: { id },
    })

    revalidatePath('/tags')
    revalidatePath(`/tags/${tag.slug}`)

    return { success: true }
  } catch (error) {
    console.error('Error deleting tag:', error)
    return { success: false, error: 'Failed to delete tag' }
  }
}
