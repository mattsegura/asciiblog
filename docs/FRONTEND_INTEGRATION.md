# Frontend Integration Guide

This guide helps frontend developers integrate with the backend API.

## 🎯 Overview

The backend provides:
- RESTful API endpoints for all CRUD operations
- Server Actions for data mutations
- TypeScript types for type safety
- Reusable database query functions

## 📦 What's Available

### 1. API Endpoints (Client-Side Fetching)

Use these for client-side data fetching:

```typescript
// In a Client Component
'use client'

export default function PostsList() {
  const [posts, setPosts] = useState([])
  
  useEffect(() => {
    fetch('/api/posts?page=1&limit=10')
      .then(res => res.json())
      .then(data => setPosts(data.data))
  }, [])
  
  return <div>{/* Render posts */}</div>
}
```

### 2. Server Actions (Server-Side Mutations)

Use these in Server Components or Server Actions:

```typescript
// In a Server Component or Server Action
import { createPost } from '@/lib/actions/posts'

export default async function CreatePostForm() {
  async function handleSubmit(formData: FormData) {
    'use server'
    
    const result = await createPost({
      title: formData.get('title') as string,
      slug: formData.get('slug') as string,
      content: formData.get('content') as string,
      authorId: 'author-id',
      published: true
    })
    
    if (result.success) {
      redirect('/posts')
    }
  }
  
  return <form action={handleSubmit}>{/* Form fields */}</form>
}
```

### 3. Database Queries (Server-Side Only)

Use these in Server Components:

```typescript
// In a Server Component
import { getPublishedPosts } from '@/lib/db/queries'

export default async function PostsPage() {
  const { posts, pagination } = await getPublishedPosts({
    page: 1,
    limit: 10
  })
  
  return <div>{/* Render posts */}</div>
}
```

## 🔧 Common Patterns

### Pattern 1: List Page with Pagination

```typescript
// app/posts/page.tsx
import { getPublishedPosts } from '@/lib/db/queries'

export default async function PostsPage({
  searchParams
}: {
  searchParams: { page?: string }
}) {
  const page = Number(searchParams.page) || 1
  
  const { posts, pagination } = await getPublishedPosts({
    page,
    limit: 10
  })
  
  return (
    <div>
      <h1>Blog Posts</h1>
      {posts.map(post => (
        <article key={post.id}>
          <h2>{post.title}</h2>
          <p>{post.excerpt}</p>
          <Link href={`/posts/${post.slug}`}>Read more</Link>
        </article>
      ))}
      
      <Pagination {...pagination} />
    </div>
  )
}
```

### Pattern 2: Single Post Page

```typescript
// app/posts/[slug]/page.tsx
import { getPostBySlug } from '@/lib/db/queries'
import { notFound } from 'next/navigation'

export default async function PostPage({
  params
}: {
  params: { slug: string }
}) {
  const post = await getPostBySlug(params.slug)
  
  if (!post) {
    notFound()
  }
  
  return (
    <article>
      <h1>{post.title}</h1>
      <div>{post.author.name}</div>
      <div dangerouslySetInnerHTML={{ __html: post.content }} />
      
      <div>
        {post.categories.map(({ category }) => (
          <span key={category.id}>{category.name}</span>
        ))}
      </div>
      
      <Comments postId={post.id} comments={post.comments} />
    </article>
  )
}
```

### Pattern 3: Create Form with Server Action

```typescript
// app/admin/posts/new/page.tsx
import { createPost } from '@/lib/actions/posts'
import { redirect } from 'next/navigation'

export default function NewPostPage() {
  async function handleCreate(formData: FormData) {
    'use server'
    
    const result = await createPost({
      title: formData.get('title') as string,
      slug: formData.get('slug') as string,
      content: formData.get('content') as string,
      excerpt: formData.get('excerpt') as string,
      authorId: 'get-from-session',
      published: formData.get('published') === 'on',
      categoryIds: formData.getAll('categories') as string[],
      tagIds: formData.getAll('tags') as string[]
    })
    
    if (result.success) {
      redirect(`/posts/${result.data.slug}`)
    }
  }
  
  return (
    <form action={handleCreate}>
      <input name="title" required />
      <input name="slug" required />
      <textarea name="content" required />
      <textarea name="excerpt" />
      <input type="checkbox" name="published" />
      <button type="submit">Create Post</button>
    </form>
  )
}
```

### Pattern 4: Client-Side Search

```typescript
// components/search.tsx
'use client'

export default function SearchPosts() {
  const [query, setQuery] = useState('')
  const [results, setResults] = useState([])
  
  const handleSearch = async () => {
    const res = await fetch(`/api/posts?search=${query}`)
    const data = await res.json()
    setResults(data.data)
  }
  
  return (
    <div>
      <input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
      />
      <button onClick={handleSearch}>Search</button>
      
      {results.map(post => (
        <div key={post.id}>{post.title}</div>
      ))}
    </div>
  )
}
```

## 📘 TypeScript Types

Import types for type safety:

```typescript
import type {
  PostWithRelations,
  PostListItem,
  CategoryWithCount,
  TagWithCount,
  CommentWithAuthor,
  PaginationMeta
} from '@/lib/db/types'

// Use in your components
interface PostsListProps {
  posts: PostListItem[]
  pagination: PaginationMeta
}
```

## 🎨 Response Handling

All API responses follow this format:

```typescript
// Success
{
  success: true,
  data: { ... },
  pagination?: { ... }
}

// Error
{
  success: false,
  error: {
    message: string,
    code?: string,
    details?: any
  }
}
```

Handle errors gracefully:

```typescript
async function fetchPosts() {
  try {
    const res = await fetch('/api/posts')
    const json = await res.json()
    
    if (!json.success) {
      console.error(json.error.message)
      return []
    }
    
    return json.data
  } catch (error) {
    console.error('Failed to fetch posts:', error)
    return []
  }
}
```

## 🔄 Data Revalidation

Server Actions automatically revalidate paths:

```typescript
// This is already handled in server actions
import { revalidatePath } from 'next/cache'

// After creating/updating/deleting
revalidatePath('/posts')
revalidatePath(`/posts/${slug}`)
```

For manual revalidation:

```typescript
import { revalidatePath } from 'next/cache'

export async function revalidatePost(slug: string) {
  'use server'
  revalidatePath(`/posts/${slug}`)
}
```

## 🎯 Best Practices

### 1. Use Server Components When Possible

```typescript
// ✅ Good - Server Component
export default async function PostsPage() {
  const { posts } = await getPublishedPosts({ page: 1, limit: 10 })
  return <PostsList posts={posts} />
}

// ❌ Avoid - Client Component for static data
'use client'
export default function PostsPage() {
  const [posts, setPosts] = useState([])
  useEffect(() => {
    fetch('/api/posts').then(...)
  }, [])
  return <PostsList posts={posts} />
}
```

### 2. Use Server Actions for Mutations

```typescript
// ✅ Good - Server Action
import { createPost } from '@/lib/actions/posts'

async function handleSubmit(formData: FormData) {
  'use server'
  await createPost({ ... })
}

// ❌ Avoid - Client-side API call
async function handleSubmit() {
  await fetch('/api/posts', {
    method: 'POST',
    body: JSON.stringify({ ... })
  })
}
```

### 3. Implement Loading States

```typescript
import { Suspense } from 'react'
import { Skeleton } from '@/components/ui/skeleton'

export default function PostsPage() {
  return (
    <Suspense fallback={<Skeleton />}>
      <PostsList />
    </Suspense>
  )
}
```

### 4. Handle Errors

```typescript
import { ErrorBoundary } from 'react-error-boundary'

export default function PostsPage() {
  return (
    <ErrorBoundary fallback={<div>Error loading posts</div>}>
      <PostsList />
    </ErrorBoundary>
  )
}
```

## 📊 Example: Complete Blog Post Page

```typescript
// app/posts/[slug]/page.tsx
import { getPostBySlug, getRelatedPosts } from '@/lib/db/queries'
import { incrementPostViews } from '@/lib/db/queries'
import { notFound } from 'next/navigation'
import { Suspense } from 'react'
import Comments from '@/components/comments'
import RelatedPosts from '@/components/related-posts'

export async function generateMetadata({ params }: { params: { slug: string } }) {
  const post = await getPostBySlug(params.slug)
  
  if (!post) return {}
  
  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      images: [post.coverImage],
    }
  }
}

export default async function PostPage({ params }: { params: { slug: string } }) {
  const post = await getPostBySlug(params.slug)
  
  if (!post) {
    notFound()
  }
  
  // Increment view count (fire and forget)
  incrementPostViews(post.id).catch(console.error)
  
  const relatedPosts = await getRelatedPosts(post.id, 3)
  
  return (
    <article className="max-w-4xl mx-auto px-4 py-8">
      {/* Cover Image */}
      {post.coverImage && (
        <img src={post.coverImage} alt={post.title} className="w-full rounded-lg" />
      )}
      
      {/* Title */}
      <h1 className="text-4xl font-bold mt-8">{post.title}</h1>
      
      {/* Meta */}
      <div className="flex items-center gap-4 mt-4 text-gray-600">
        <img src={post.author.avatar} alt={post.author.name} className="w-10 h-10 rounded-full" />
        <div>
          <div className="font-medium">{post.author.name}</div>
          <div className="text-sm">
            {new Date(post.publishedAt).toLocaleDateString()} · {post.readingTime} min read
          </div>
        </div>
      </div>
      
      {/* Categories & Tags */}
      <div className="flex gap-2 mt-4">
        {post.categories.map(({ category }) => (
          <span key={category.id} className="px-3 py-1 bg-blue-100 rounded-full text-sm">
            {category.name}
          </span>
        ))}
        {post.tags.map(({ tag }) => (
          <span key={tag.id} className="px-3 py-1 bg-gray-100 rounded-full text-sm">
            #{tag.name}
          </span>
        ))}
      </div>
      
      {/* Content */}
      <div 
        className="prose prose-lg mt-8"
        dangerouslySetInnerHTML={{ __html: post.content }}
      />
      
      {/* Related Posts */}
      {relatedPosts.length > 0 && (
        <div className="mt-12">
          <h2 className="text-2xl font-bold mb-4">Related Posts</h2>
          <RelatedPosts posts={relatedPosts} />
        </div>
      )}
      
      {/* Comments */}
      <div className="mt-12">
        <h2 className="text-2xl font-bold mb-4">Comments ({post._count.comments})</h2>
        <Suspense fallback={<div>Loading comments...</div>}>
          <Comments postId={post.id} initialComments={post.comments} />
        </Suspense>
      </div>
    </article>
  )
}
```

## 🚀 Next Steps

1. **Build UI Components**: Create reusable components for posts, comments, etc.
2. **Add Authentication**: Integrate with NextAuth.js (Agent 4)
3. **Implement Search**: Build search UI using the search endpoint
4. **Add Pagination**: Create pagination components
5. **Optimize Images**: Use Next.js Image component
6. **Add Loading States**: Implement Suspense boundaries
7. **Error Handling**: Add error boundaries

## 📚 Resources

- [Next.js App Router Docs](https://nextjs.org/docs/app)
- [Server Actions](https://nextjs.org/docs/app/building-your-application/data-fetching/server-actions-and-mutations)
- [API Documentation](./API.md)
- [Database Schema](./DATABASE_SCHEMA.md)

---

Happy building! 🎉
