# Quick Reference Guide

## 🚀 Getting Started (5 Minutes)

```bash
# 1. Install dependencies
npm install

# 2. Set up database URL in .env
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/blog_db"

# 3. Push schema to database
npm run db:push

# 4. Seed with sample data
npm run db:seed

# 5. Start development server
npm run dev
```

Visit: `http://localhost:3000`

---

## 📡 API Endpoints Cheat Sheet

### Posts
```bash
GET    /api/posts              # List posts (paginated)
POST   /api/posts              # Create post
GET    /api/posts/:id          # Get single post
PUT    /api/posts/:id          # Update post
DELETE /api/posts/:id          # Delete post
```

### Categories
```bash
GET    /api/categories         # List all
POST   /api/categories         # Create
GET    /api/categories/:id     # Get one
PUT    /api/categories/:id     # Update
DELETE /api/categories/:id     # Delete
```

### Tags
```bash
GET    /api/tags               # List all
POST   /api/tags               # Create
GET    /api/tags/:id           # Get one
PUT    /api/tags/:id           # Update
DELETE /api/tags/:id           # Delete
```

### Comments
```bash
GET    /api/comments           # List (with filters)
POST   /api/comments           # Create
GET    /api/comments/:id       # Get one
PUT    /api/comments/:id       # Update
DELETE /api/comments/:id       # Delete
```

---

## 🔍 Query Parameters

### Posts
```
?page=1                    # Page number
?limit=10                  # Items per page
?search=keyword            # Search in title/content
?categorySlug=web-dev      # Filter by category
?tagSlug=typescript        # Filter by tag
?authorId=clx123           # Filter by author
```

### Comments
```
?postId=clx123             # Filter by post
?authorId=clx456           # Filter by author
?approved=true             # Filter by approval
?page=1&limit=20           # Pagination
```

---

## 💻 Code Examples

### Fetch Posts (Client Component)
```typescript
'use client'

const response = await fetch('/api/posts?page=1&limit=10')
const { data: posts, pagination } = await response.json()
```

### Create Post (Server Action)
```typescript
'use server'

import { createPost } from '@/lib/actions/posts'

const result = await createPost({
  title: "My Post",
  slug: "my-post",
  content: "Content here...",
  authorId: "clx123",
  published: true,
  categoryIds: ["clx456"],
  tagIds: ["clx789"]
})
```

### Get Post with Relations
```typescript
import { getPostBySlug } from '@/lib/db/queries'

const post = await getPostBySlug('my-post-slug')
// Includes: author, categories, tags, comments
```

### Search Posts
```typescript
const response = await fetch('/api/posts?search=next.js')
const { data: posts } = await response.json()
```

---

## 🗄️ Database Queries

### Using Prisma Client
```typescript
import prisma from '@/lib/db/client'

// Get all published posts
const posts = await prisma.post.findMany({
  where: { published: true },
  include: { author: true },
  orderBy: { publishedAt: 'desc' }
})

// Create a post
const post = await prisma.post.create({
  data: {
    title: "Title",
    slug: "slug",
    content: "Content",
    author: { connect: { id: authorId } }
  }
})
```

### Using Helper Functions
```typescript
import {
  getPublishedPosts,
  getPostBySlug,
  getCategories,
  getTags,
  getPopularPosts,
  getRelatedPosts
} from '@/lib/db/queries'

// Get paginated posts
const result = await getPublishedPosts({
  page: 1,
  limit: 10,
  categorySlug: 'web-development'
})

// Get popular posts
const popular = await getPopularPosts(5)
```

---

## ✅ Validation Schemas

### Create Post
```typescript
import { createPostSchema } from '@/lib/validations/post'

const validatedData = createPostSchema.parse({
  title: "Post Title",           // Required, 1-200 chars
  slug: "post-title",             // Required, lowercase-with-hyphens
  content: "Post content...",     // Required
  excerpt: "Brief description",   // Optional, max 500 chars
  coverImage: "https://...",      // Optional, valid URL
  published: false,               // Boolean
  authorId: "clx123",             // Required, valid CUID
  categoryIds: ["clx456"],        // Optional array
  tagIds: ["clx789"],             // Optional array
  readingTime: 5                  // Optional, positive integer
})
```

### Create Comment
```typescript
import { createCommentSchema } from '@/lib/validations/comment'

const validatedData = createCommentSchema.parse({
  content: "Great post!",         // Required, 1-2000 chars
  postId: "clx123",               // Required, valid CUID
  authorId: "clx456",             // Required, valid CUID
  parentId: null                  // Optional, for replies
})
```

---

## 🎨 Response Format

### Success Response
```json
{
  "success": true,
  "data": { ... },
  "pagination": {              // Only for paginated endpoints
    "page": 1,
    "limit": 10,
    "total": 25,
    "totalPages": 3,
    "hasMore": true
  }
}
```

### Error Response
```json
{
  "success": false,
  "error": {
    "message": "Error description",
    "code": "ERROR_CODE",
    "details": { ... }
  }
}
```

---

## 🔧 Common Commands

```bash
# Development
npm run dev                    # Start dev server
npm run build                  # Build for production
npm run start                  # Start production server

# Database
npm run db:generate            # Generate Prisma client
npm run db:push                # Push schema to DB
npm run db:migrate             # Create migration
npm run db:seed                # Seed database
npx prisma studio              # Open database GUI

# Utilities
npm run lint                   # Run ESLint
npx prisma format              # Format schema
npx prisma validate            # Validate schema
```

---

## 🐛 Troubleshooting

### Database Connection Error
```bash
# Check if PostgreSQL is running
docker ps                      # For Docker
brew services list             # For macOS

# Verify DATABASE_URL in .env
echo $DATABASE_URL
```

### Prisma Client Not Found
```bash
npm run db:generate
```

### Port Already in Use
```bash
# Kill process on port 3000
lsof -ti:3000 | xargs kill -9

# Or use different port
PORT=3001 npm run dev
```

### Migration Issues
```bash
# Reset database (WARNING: Deletes all data)
npx prisma migrate reset

# Then push schema and seed
npm run db:push
npm run db:seed
```

---

## 📁 File Locations

```
app/api/              → API routes
lib/actions/          → Server actions
lib/db/               → Database utilities
lib/validations/      → Zod schemas
prisma/               → Database schema & seed
docs/                 → Documentation
```

---

## 🔑 Environment Variables

```env
# Required
DATABASE_URL="postgresql://..."

# Optional
NEXT_PUBLIC_APP_URL="http://localhost:3000"
```

---

## 📊 Sample Data IDs

After seeding, you'll have:
- 3 authors (get IDs from `/api/authors` - not implemented yet, use Prisma Studio)
- 5 categories (get from `/api/categories`)
- 20 tags (get from `/api/tags`)
- 3 posts (get from `/api/posts`)

Use Prisma Studio to view IDs:
```bash
npx prisma studio
```

---

## 🎯 Common Tasks

### Create a New Post
```bash
curl -X POST http://localhost:3000/api/posts \
  -H "Content-Type: application/json" \
  -d '{
    "title": "My New Post",
    "slug": "my-new-post",
    "content": "Post content here...",
    "authorId": "GET_FROM_PRISMA_STUDIO",
    "published": true
  }'
```

### Get Posts by Category
```bash
curl "http://localhost:3000/api/posts?categorySlug=web-development"
```

### Search Posts
```bash
curl "http://localhost:3000/api/posts?search=typescript"
```

### Create a Comment
```bash
curl -X POST http://localhost:3000/api/comments \
  -H "Content-Type: application/json" \
  -d '{
    "content": "Great article!",
    "postId": "POST_ID",
    "authorId": "AUTHOR_ID"
  }'
```

---

## 📚 Documentation

- **Full API Docs**: [docs/API.md](./docs/API.md)
- **Setup Guide**: [docs/SETUP.md](./docs/SETUP.md)
- **Database Schema**: [docs/DATABASE_SCHEMA.md](./docs/DATABASE_SCHEMA.md)
- **Completion Summary**: [BACKEND_COMPLETION_SUMMARY.md](./BACKEND_COMPLETION_SUMMARY.md)

---

## 💡 Tips

1. **Use Prisma Studio** for easy database browsing: `npx prisma studio`
2. **Check validation errors** in the response `details` field
3. **Use pagination** for large datasets to improve performance
4. **Include relations** only when needed to optimize queries
5. **Test with curl** before integrating with frontend

---

## 🚀 Ready to Build!

The backend is fully functional. Start building your frontend by:
1. Fetching data from API endpoints
2. Using server actions for mutations
3. Leveraging TypeScript types from `lib/db/types.ts`

Happy coding! 🎉
