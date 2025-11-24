# Blog Platform API Documentation

## Overview

This document provides comprehensive documentation for the Blog Platform REST API. All endpoints return JSON responses and follow RESTful conventions.

**Base URL**: `http://localhost:3000/api`

## Response Format

All API responses follow this standard format:

```json
{
  "success": true,
  "data": { ... },
  "pagination": { ... } // Only for paginated endpoints
}
```

Error responses:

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

## HTTP Status Codes

- `200 OK` - Request successful
- `201 Created` - Resource created successfully
- `400 Bad Request` - Invalid request data
- `404 Not Found` - Resource not found
- `409 Conflict` - Resource conflict (e.g., duplicate slug)
- `500 Internal Server Error` - Server error

---

## Posts API

### Get All Posts

**GET** `/api/posts`

Retrieve a paginated list of published posts.

**Query Parameters:**

| Parameter | Type | Default | Description |
|-----------|------|---------|-------------|
| `page` | number | 1 | Page number |
| `limit` | number | 10 | Items per page (max 100) |
| `categorySlug` | string | - | Filter by category slug |
| `tagSlug` | string | - | Filter by tag slug |
| `authorId` | string | - | Filter by author ID |
| `search` | string | - | Search in title, content, excerpt |

**Example Request:**

```bash
GET /api/posts?page=1&limit=10&categorySlug=web-development
```

**Example Response:**

```json
{
  "success": true,
  "data": [
    {
      "id": "clx1234567890",
      "title": "Getting Started with Next.js 14",
      "slug": "getting-started-nextjs-14",
      "excerpt": "Learn how to build modern web applications...",
      "content": "# Getting Started...",
      "coverImage": "https://example.com/image.jpg",
      "published": true,
      "publishedAt": "2024-01-15T10:00:00Z",
      "viewCount": 150,
      "readingTime": 8,
      "createdAt": "2024-01-15T09:00:00Z",
      "updatedAt": "2024-01-15T09:00:00Z",
      "author": {
        "id": "clx0987654321",
        "name": "John Doe",
        "email": "john@example.com",
        "avatar": "https://example.com/avatar.jpg",
        "bio": "Full-stack developer..."
      },
      "categories": [
        {
          "id": "clx1111111111",
          "category": {
            "id": "clx2222222222",
            "name": "Web Development",
            "slug": "web-development"
          }
        }
      ],
      "tags": [
        {
          "id": "clx3333333333",
          "tag": {
            "id": "clx4444444444",
            "name": "Next.js",
            "slug": "nextjs"
          }
        }
      ],
      "_count": {
        "comments": 5
      }
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 25,
    "totalPages": 3,
    "hasMore": true
  }
}
```

### Create Post

**POST** `/api/posts`

Create a new blog post.

**Request Body:**

```json
{
  "title": "My New Post",
  "slug": "my-new-post",
  "content": "# Post content in markdown...",
  "excerpt": "Brief description of the post",
  "coverImage": "https://example.com/cover.jpg",
  "published": false,
  "publishedAt": null,
  "authorId": "clx0987654321",
  "categoryIds": ["clx2222222222"],
  "tagIds": ["clx4444444444", "clx5555555555"],
  "readingTime": 5
}
```

**Validation Rules:**

- `title`: Required, 1-200 characters
- `slug`: Required, lowercase with hyphens only
- `content`: Required
- `excerpt`: Optional, max 500 characters
- `coverImage`: Optional, must be valid URL
- `authorId`: Required, valid CUID
- `categoryIds`: Optional array of CUIDs
- `tagIds`: Optional array of CUIDs

**Example Response:**

```json
{
  "success": true,
  "data": {
    "id": "clx9999999999",
    "title": "My New Post",
    "slug": "my-new-post",
    ...
  }
}
```

### Get Single Post

**GET** `/api/posts/:id`

Retrieve a single post by ID.

**Example Request:**

```bash
GET /api/posts/clx1234567890
```

### Update Post

**PUT** `/api/posts/:id`

Update an existing post.

**Request Body:** (All fields optional)

```json
{
  "title": "Updated Title",
  "published": true,
  "publishedAt": "2024-01-20T10:00:00Z"
}
```

### Delete Post

**DELETE** `/api/posts/:id`

Delete a post and all related data (cascade).

**Example Response:**

```json
{
  "success": true,
  "data": {
    "message": "Post deleted successfully"
  }
}
```

---

## Categories API

### Get All Categories

**GET** `/api/categories`

Retrieve all categories with post counts.

**Example Response:**

```json
{
  "success": true,
  "data": [
    {
      "id": "clx2222222222",
      "name": "Web Development",
      "slug": "web-development",
      "description": "Articles about modern web development...",
      "createdAt": "2024-01-01T00:00:00Z",
      "updatedAt": "2024-01-01T00:00:00Z",
      "_count": {
        "posts": 15
      }
    }
  ]
}
```

### Create Category

**POST** `/api/categories`

**Request Body:**

```json
{
  "name": "DevOps",
  "slug": "devops",
  "description": "DevOps practices and tools"
}
```

### Get Single Category

**GET** `/api/categories/:id`

### Update Category

**PUT** `/api/categories/:id`

### Delete Category

**DELETE** `/api/categories/:id`

---

## Tags API

### Get All Tags

**GET** `/api/tags`

Retrieve all tags with post counts.

### Create Tag

**POST** `/api/tags`

**Request Body:**

```json
{
  "name": "TypeScript",
  "slug": "typescript"
}
```

### Get Single Tag

**GET** `/api/tags/:id`

### Update Tag

**PUT** `/api/tags/:id`

### Delete Tag

**DELETE** `/api/tags/:id`

---

## Comments API

### Get Comments

**GET** `/api/comments`

Retrieve comments with filters.

**Query Parameters:**

| Parameter | Type | Default | Description |
|-----------|------|---------|-------------|
| `postId` | string | - | Filter by post ID |
| `authorId` | string | - | Filter by author ID |
| `approved` | boolean | - | Filter by approval status |
| `page` | number | 1 | Page number |
| `limit` | number | 20 | Items per page |

**Example Response:**

```json
{
  "success": true,
  "data": [
    {
      "id": "clx7777777777",
      "content": "Great article!",
      "approved": true,
      "createdAt": "2024-01-16T12:00:00Z",
      "updatedAt": "2024-01-16T12:00:00Z",
      "author": {
        "id": "clx0987654321",
        "name": "Jane Smith",
        "avatar": "https://example.com/avatar.jpg"
      },
      "post": {
        "id": "clx1234567890",
        "title": "Getting Started with Next.js 14",
        "slug": "getting-started-nextjs-14"
      },
      "replies": []
    }
  ],
  "pagination": { ... }
}
```

### Create Comment

**POST** `/api/comments`

**Request Body:**

```json
{
  "content": "This is a great post!",
  "postId": "clx1234567890",
  "authorId": "clx0987654321",
  "parentId": null
}
```

For replies, include `parentId`:

```json
{
  "content": "Thanks for your feedback!",
  "postId": "clx1234567890",
  "authorId": "clx1111111111",
  "parentId": "clx7777777777"
}
```

### Get Single Comment

**GET** `/api/comments/:id`

### Update Comment

**PUT** `/api/comments/:id`

**Request Body:**

```json
{
  "content": "Updated comment text",
  "approved": true
}
```

### Delete Comment

**DELETE** `/api/comments/:id`

Deletes the comment and all its replies (cascade).

---

## Server Actions

Server actions provide an alternative to API routes for data mutations in Next.js.

### Post Actions

```typescript
import { createPost, updatePost, deletePost, togglePostPublished } from '@/lib/actions/posts'

// Create post
const result = await createPost({
  title: "New Post",
  slug: "new-post",
  content: "Content...",
  authorId: "clx123",
  // ...
})

// Update post
await updatePost("postId", { title: "Updated Title" })

// Delete post
await deletePost("postId")

// Toggle published status
await togglePostPublished("postId")
```

### Comment Actions

```typescript
import { createComment, updateComment, deleteComment, approveComment } from '@/lib/actions/comments'

// Create comment
await createComment({
  content: "Great post!",
  postId: "clx123",
  authorId: "clx456"
})

// Approve comment
await approveComment("commentId")
```

### Category & Tag Actions

```typescript
import { createCategory, updateCategory, deleteCategory } from '@/lib/actions/categories'
import { createTag, updateTag, deleteTag } from '@/lib/actions/tags'
```

---

## Error Handling

### Validation Errors

```json
{
  "success": false,
  "error": {
    "message": "Validation failed",
    "code": "VALIDATION_ERROR",
    "details": [
      {
        "field": "title",
        "message": "Title is required"
      }
    ]
  }
}
```

### Database Errors

```json
{
  "success": false,
  "error": {
    "message": "A record with this unique field already exists",
    "code": "UNIQUE_CONSTRAINT_VIOLATION",
    "details": {
      "field": ["slug"]
    }
  }
}
```

---

## Rate Limiting

Currently, no rate limiting is implemented. For production, consider adding rate limiting middleware.

## Authentication

Authentication is not yet implemented. All endpoints are currently public. Future versions will include:

- JWT-based authentication
- Role-based access control (Admin, Author, Reader)
- Protected routes for create/update/delete operations

---

## Database Queries

The API uses Prisma ORM with PostgreSQL. Helper functions are available in `lib/db/queries.ts`:

```typescript
import {
  getPublishedPosts,
  getPostBySlug,
  getPostById,
  incrementPostViews,
  getCategories,
  getTags,
  getPopularPosts,
  getRelatedPosts,
  getAuthorWithPosts,
  getPostComments
} from '@/lib/db/queries'
```

---

## Setup Instructions

1. **Install Dependencies:**
   ```bash
   npm install
   ```

2. **Configure Database:**
   Update `.env` with your PostgreSQL connection string:
   ```
   DATABASE_URL="postgresql://user:password@localhost:5432/blog_db"
   ```

3. **Run Migrations:**
   ```bash
   npm run db:push
   ```

4. **Seed Database:**
   ```bash
   npm run db:seed
   ```

5. **Start Development Server:**
   ```bash
   npm run dev
   ```

The API will be available at `http://localhost:3000/api`

---

## Testing

Use tools like Postman, Insomnia, or curl to test the API:

```bash
# Get all posts
curl http://localhost:3000/api/posts

# Create a post
curl -X POST http://localhost:3000/api/posts \
  -H "Content-Type: application/json" \
  -d '{"title":"Test Post","slug":"test-post","content":"Content...","authorId":"clx123"}'

# Get single post
curl http://localhost:3000/api/posts/clx1234567890
```

---

## Support

For issues or questions, please refer to the project repository or contact the development team.
