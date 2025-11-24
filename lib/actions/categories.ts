'use server'

import { revalidatePath } from 'next/cache'
import prisma from '@/lib/db/client'
import { createCategorySchema, updateCategorySchema } from '@/lib/validations/category'
import type { CreateCategoryInput, UpdateCategoryInput } from '@/lib/validations/category'

// Server action to create a category
export async function createCategory(data: CreateCategoryInput) {
  try {
    const validatedData = createCategorySchema.parse(data)

    const category = await prisma.category.create({
      data: validatedData,
    })

    revalidatePath('/categories')

    return { success: true, data: category }
  } catch (error) {
    console.error('Error creating category:', error)
    return { success: false, error: 'Failed to create category' }
  }
}

// Server action to update a category
export async function updateCategory(id: string, data: UpdateCategoryInput) {
  try {
    const validatedData = updateCategorySchema.parse(data)

    const category = await prisma.category.update({
      where: { id },
      data: validatedData,
    })

    revalidatePath('/categories')
    revalidatePath(`/categories/${category.slug}`)

    return { success: true, data: category }
  } catch (error) {
    console.error('Error updating category:', error)
    return { success: false, error: 'Failed to update category' }
  }
}

// Server action to delete a category
export async function deleteCategory(id: string) {
  try {
    const category = await prisma.category.findUnique({
      where: { id },
      select: { slug: true },
    })

    if (!category) {
      return { success: false, error: 'Category not found' }
    }

    await prisma.category.delete({
      where: { id },
    })

    revalidatePath('/categories')
    revalidatePath(`/categories/${category.slug}`)

    return { success: true }
  } catch (error) {
    console.error('Error deleting category:', error)
    return { success: false, error: 'Failed to delete category' }
  }
}
