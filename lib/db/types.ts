import { Prisma } from '@prisma/client'
import { postInclude } from './queries'

// Infer types from Prisma queries
export type PostWithRelations = Prisma.PostGetPayload<{
  include: typeof postInclude
}>

export type PostListItem = Prisma.PostGetPayload<{
  include: typeof postInclude
}>

export type CategoryWithCount = Prisma.CategoryGetPayload<{
  include: {
    _count: {
      select: {
        posts: true
      }
    }
  }
}>

export type TagWithCount = Prisma.TagGetPayload<{
  include: {
    _count: {
      select: {
        posts: true
      }
    }
  }
}>

export type CommentWithAuthor = Prisma.CommentGetPayload<{
  include: {
    author: {
      select: {
        id: true
        name: true
        avatar: true
      }
    }
    replies: {
      include: {
        author: {
          select: {
            id: true
            name: true
            avatar: true
          }
        }
      }
    }
  }
}>

export type PaginationMeta = {
  page: number
  limit: number
  total: number
  totalPages: number
  hasMore: boolean
}

export type PaginatedResponse<T> = {
  data: T[]
  pagination: PaginationMeta
}
