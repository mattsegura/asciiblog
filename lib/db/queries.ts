import { Prisma } from '@prisma/client'
import prisma from './client'

// Type-safe query helpers for common operations

// Post queries with relations
export const postInclude = {
  author: {
    select: {
      id: true,
      name: true,
      email: true,
      avatar: true,
      bio: true,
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
  _count: {
    select: {
      comments: true,
    },
  },
} satisfies Prisma.PostInclude

// Get published posts with pagination
export async function getPublishedPosts({
  page = 1,
  limit = 10,
  categorySlug,
  tagSlug,
  authorId,
  search,
}: {
  page?: number
  limit?: number
  categorySlug?: string
  tagSlug?: string
  authorId?: string
  search?: string
}) {
  const skip = (page - 1) * limit

  const where: Prisma.PostWhereInput = {
    published: true,
    ...(categorySlug && {
      categories: {
        some: {
          category: {
            slug: categorySlug,
          },
        },
      },
    }),
    ...(tagSlug && {
      tags: {
        some: {
          tag: {
            slug: tagSlug,
          },
        },
      },
    }),
    ...(authorId && {
      authorId,
    }),
    ...(search && {
      OR: [
        { title: { contains: search, mode: 'insensitive' } },
        { content: { contains: search, mode: 'insensitive' } },
        { excerpt: { contains: search, mode: 'insensitive' } },
      ],
    }),
  }

  const [posts, total] = await Promise.all([
    prisma.post.findMany({
      where,
      include: postInclude,
      orderBy: {
        publishedAt: 'desc',
      },
      skip,
      take: limit,
    }),
    prisma.post.count({ where }),
  ])

  return {
    posts,
    pagination: {
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit),
      hasMore: skip + posts.length < total,
    },
  }
}

// Get single post by slug
export async function getPostBySlug(slug: string) {
  return prisma.post.findUnique({
    where: { slug },
    include: {
      ...postInclude,
      comments: {
        where: {
          approved: true,
          parentId: null, // Only get top-level comments
        },
        include: {
          author: {
            select: {
              id: true,
              name: true,
              avatar: true,
            },
          },
          replies: {
            include: {
              author: {
                select: {
                  id: true,
                  name: true,
                  avatar: true,
                },
              },
            },
            orderBy: {
              createdAt: 'asc',
            },
          },
        },
        orderBy: {
          createdAt: 'desc',
        },
      },
    },
  })
}

// Get post by ID
export async function getPostById(id: string) {
  return prisma.post.findUnique({
    where: { id },
    include: postInclude,
  })
}

// Increment post view count
export async function incrementPostViews(postId: string) {
  return prisma.post.update({
    where: { id: postId },
    data: {
      viewCount: {
        increment: 1,
      },
    },
  })
}

// Get all categories with post count
export async function getCategories() {
  const categories = await prisma.category.findMany({
    include: {
      _count: {
        select: {
          posts: true,
        },
      },
    },
    orderBy: {
      name: 'asc',
    },
  })

  return categories
}

// Get all tags with post count
export async function getTags() {
  const tags = await prisma.tag.findMany({
    include: {
      _count: {
        select: {
          posts: true,
        },
      },
    },
    orderBy: {
      name: 'asc',
    },
  })

  return tags
}

// Get popular posts (by view count)
export async function getPopularPosts(limit = 5) {
  return prisma.post.findMany({
    where: {
      published: true,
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
    orderBy: {
      viewCount: 'desc',
    },
    take: limit,
  })
}

// Get related posts (by shared tags)
export async function getRelatedPosts(postId: string, limit = 3) {
  const post = await prisma.post.findUnique({
    where: { id: postId },
    include: {
      tags: {
        select: {
          tagId: true,
        },
      },
    },
  })

  if (!post) return []

  const tagIds = post.tags.map((t) => t.tagId)

  return prisma.post.findMany({
    where: {
      published: true,
      id: {
        not: postId,
      },
      tags: {
        some: {
          tagId: {
            in: tagIds,
          },
        },
      },
    },
    include: {
      author: {
        select: {
          id: true,
          name: true,
          avatar: true,
        },
      },
      tags: {
        include: {
          tag: true,
        },
      },
    },
    take: limit,
    orderBy: {
      publishedAt: 'desc',
    },
  })
}

// Get author with their posts
export async function getAuthorWithPosts(authorId: string) {
  return prisma.author.findUnique({
    where: { id: authorId },
    include: {
      posts: {
        where: {
          published: true,
        },
        include: {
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
        orderBy: {
          publishedAt: 'desc',
        },
      },
      _count: {
        select: {
          posts: true,
          comments: true,
        },
      },
    },
  })
}

// Get comments for a post
export async function getPostComments(postId: string) {
  return prisma.comment.findMany({
    where: {
      postId,
      approved: true,
      parentId: null,
    },
    include: {
      author: {
        select: {
          id: true,
          name: true,
          avatar: true,
        },
      },
      replies: {
        include: {
          author: {
            select: {
              id: true,
              name: true,
              avatar: true,
            },
          },
        },
        orderBy: {
          createdAt: 'asc',
        },
      },
    },
    orderBy: {
      createdAt: 'desc',
    },
  })
}
