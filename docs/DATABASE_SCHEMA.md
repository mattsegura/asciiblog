# Database Schema Documentation

## Overview

The blog platform uses PostgreSQL as the database with Prisma as the ORM. The schema is designed to support a full-featured blog with posts, authors, categories, tags, and comments.

## Entity Relationship Diagram

```
┌─────────────┐       ┌──────────────┐       ┌─────────────┐
│   Authors   │──────<│    Posts     │>──────│  Comments   │
└─────────────┘       └──────────────┘       └─────────────┘
                            │  │                     │
                            │  │                     │
                            │  └──────────┐          │
                            │             │          │
                      ┌─────▼──┐    ┌────▼────┐     │
                      │Categories│  │  Tags   │     │
                      └──────────┘  └─────────┘     │
                            │             │          │
                            │             │          │
                      ┌─────▼──────┐┌────▼─────┐    │
                      │PostCategory││ PostTag  │    │
                      └────────────┘└──────────┘    │
                                                     │
                                              ┌──────▼──────┐
                                              │   Comments  │
                                              │  (replies)  │
                                              └─────────────┘
```

## Tables

### authors

Stores information about blog authors and users.

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| id | String (CUID) | PRIMARY KEY | Unique identifier |
| name | String | NOT NULL | Author's full name |
| email | String | UNIQUE, NOT NULL | Email address |
| bio | Text | NULLABLE | Author biography |
| avatar | String | NULLABLE | Avatar image URL |
| socialLinks | JSON | NULLABLE | Social media links |
| createdAt | DateTime | DEFAULT now() | Creation timestamp |
| updatedAt | DateTime | AUTO UPDATE | Last update timestamp |

**Indexes:**
- `email` (unique index)

**Relationships:**
- One-to-Many with `posts`
- One-to-Many with `comments`

**Example socialLinks JSON:**
```json
{
  "twitter": "https://twitter.com/username",
  "github": "https://github.com/username",
  "linkedin": "https://linkedin.com/in/username",
  "website": "https://example.com"
}
```

---

### posts

Main table for blog posts.

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| id | String (CUID) | PRIMARY KEY | Unique identifier |
| title | String | NOT NULL | Post title |
| slug | String | UNIQUE, NOT NULL | URL-friendly slug |
| content | Text | NOT NULL | Post content (markdown) |
| excerpt | Text | NULLABLE | Short description |
| coverImage | String | NULLABLE | Cover image URL |
| published | Boolean | DEFAULT false | Publication status |
| publishedAt | DateTime | NULLABLE | Publication date |
| viewCount | Integer | DEFAULT 0 | Number of views |
| readingTime | Integer | NULLABLE | Estimated reading time (minutes) |
| authorId | String | FOREIGN KEY | Reference to author |
| createdAt | DateTime | DEFAULT now() | Creation timestamp |
| updatedAt | DateTime | AUTO UPDATE | Last update timestamp |

**Indexes:**
- `slug` (unique index)
- `authorId`
- `published, publishedAt` (composite index)

**Relationships:**
- Many-to-One with `authors`
- One-to-Many with `post_categories`
- One-to-Many with `post_tags`
- One-to-Many with `comments`

**Cascade Behavior:**
- Deleting an author deletes all their posts
- Deleting a post deletes all related categories, tags, and comments

---

### categories

Organizes posts into categories.

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| id | String (CUID) | PRIMARY KEY | Unique identifier |
| name | String | UNIQUE, NOT NULL | Category name |
| slug | String | UNIQUE, NOT NULL | URL-friendly slug |
| description | Text | NULLABLE | Category description |
| createdAt | DateTime | DEFAULT now() | Creation timestamp |
| updatedAt | DateTime | AUTO UPDATE | Last update timestamp |

**Indexes:**
- `slug` (unique index)

**Relationships:**
- One-to-Many with `post_categories`

---

### tags

Tags for posts (more granular than categories).

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| id | String (CUID) | PRIMARY KEY | Unique identifier |
| name | String | UNIQUE, NOT NULL | Tag name |
| slug | String | UNIQUE, NOT NULL | URL-friendly slug |
| createdAt | DateTime | DEFAULT now() | Creation timestamp |
| updatedAt | DateTime | AUTO UPDATE | Last update timestamp |

**Indexes:**
- `slug` (unique index)

**Relationships:**
- One-to-Many with `post_tags`

---

### post_categories

Junction table for many-to-many relationship between posts and categories.

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| id | String (CUID) | PRIMARY KEY | Unique identifier |
| postId | String | FOREIGN KEY | Reference to post |
| categoryId | String | FOREIGN KEY | Reference to category |
| createdAt | DateTime | DEFAULT now() | Creation timestamp |

**Indexes:**
- `postId`
- `categoryId`
- `postId, categoryId` (unique composite index)

**Relationships:**
- Many-to-One with `posts`
- Many-to-One with `categories`

**Cascade Behavior:**
- Deleting a post deletes all its category associations
- Deleting a category deletes all its post associations

---

### post_tags

Junction table for many-to-many relationship between posts and tags.

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| id | String (CUID) | PRIMARY KEY | Unique identifier |
| postId | String | FOREIGN KEY | Reference to post |
| tagId | String | FOREIGN KEY | Reference to tag |
| createdAt | DateTime | DEFAULT now() | Creation timestamp |

**Indexes:**
- `postId`
- `tagId`
- `postId, tagId` (unique composite index)

**Relationships:**
- Many-to-One with `posts`
- Many-to-One with `tags`

**Cascade Behavior:**
- Deleting a post deletes all its tag associations
- Deleting a tag deletes all its post associations

---

### comments

Stores comments on posts with support for nested replies.

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| id | String (CUID) | PRIMARY KEY | Unique identifier |
| content | Text | NOT NULL | Comment content |
| postId | String | FOREIGN KEY | Reference to post |
| authorId | String | FOREIGN KEY | Reference to author |
| parentId | String | FOREIGN KEY, NULLABLE | Reference to parent comment |
| approved | Boolean | DEFAULT false | Approval status |
| createdAt | DateTime | DEFAULT now() | Creation timestamp |
| updatedAt | DateTime | AUTO UPDATE | Last update timestamp |

**Indexes:**
- `postId`
- `authorId`
- `parentId`
- `approved, createdAt` (composite index)

**Relationships:**
- Many-to-One with `posts`
- Many-to-One with `authors`
- Self-referential (parent-child for threading)

**Cascade Behavior:**
- Deleting a post deletes all its comments
- Deleting an author deletes all their comments
- Deleting a parent comment deletes all its replies

**Comment Threading:**
- Top-level comments have `parentId = null`
- Replies have `parentId` pointing to parent comment
- Supports unlimited nesting depth

---

## Data Types

### CUID
- Collision-resistant unique identifier
- Example: `clx1234567890abcdef`
- Generated automatically by Prisma

### DateTime
- ISO 8601 format
- Example: `2024-01-15T10:30:00.000Z`
- Stored in UTC

### JSON
- Flexible structure for complex data
- Used for `socialLinks` in authors table

---

## Constraints and Validations

### Unique Constraints
- `authors.email` - No duplicate emails
- `posts.slug` - No duplicate slugs
- `categories.name` - No duplicate category names
- `categories.slug` - No duplicate category slugs
- `tags.name` - No duplicate tag names
- `tags.slug` - No duplicate tag slugs
- `post_categories(postId, categoryId)` - No duplicate associations
- `post_tags(postId, tagId)` - No duplicate associations

### Foreign Key Constraints
All foreign keys enforce referential integrity with cascade delete where appropriate.

### Check Constraints (Application Level)
Enforced by Zod validation schemas:
- Post title: 1-200 characters
- Post slug: lowercase with hyphens only
- Category name: 1-100 characters
- Tag name: 1-50 characters
- Comment content: 1-2000 characters

---

## Indexes

Indexes are strategically placed to optimize common queries:

1. **Lookup by slug**: Posts, categories, and tags
2. **Filter by author**: Posts and comments
3. **Filter by published status**: Posts
4. **Sort by date**: Posts (publishedAt), comments (createdAt)
5. **Join optimization**: All foreign keys

---

## Query Patterns

### Get Published Posts with Relations
```typescript
const posts = await prisma.post.findMany({
  where: { published: true },
  include: {
    author: true,
    categories: { include: { category: true } },
    tags: { include: { tag: true } },
    _count: { select: { comments: true } }
  },
  orderBy: { publishedAt: 'desc' }
})
```

### Get Post with Comments (Threaded)
```typescript
const post = await prisma.post.findUnique({
  where: { slug: 'post-slug' },
  include: {
    comments: {
      where: { approved: true, parentId: null },
      include: {
        author: true,
        replies: {
          include: { author: true },
          orderBy: { createdAt: 'asc' }
        }
      },
      orderBy: { createdAt: 'desc' }
    }
  }
})
```

### Search Posts
```typescript
const posts = await prisma.post.findMany({
  where: {
    published: true,
    OR: [
      { title: { contains: searchTerm, mode: 'insensitive' } },
      { content: { contains: searchTerm, mode: 'insensitive' } },
      { excerpt: { contains: searchTerm, mode: 'insensitive' } }
    ]
  }
})
```

---

## Migration Strategy

### Development
Use `prisma db push` for rapid iteration:
```bash
npm run db:push
```

### Production
Use migrations for version control:
```bash
npx prisma migrate dev --name description
npx prisma migrate deploy
```

---

## Backup and Restore

### Backup
```bash
pg_dump -U postgres blog_db > backup.sql
```

### Restore
```bash
psql -U postgres blog_db < backup.sql
```

---

## Performance Considerations

1. **Indexes**: All foreign keys and frequently queried fields are indexed
2. **Pagination**: Use cursor-based or offset pagination for large datasets
3. **Eager Loading**: Use `include` to avoid N+1 queries
4. **Connection Pooling**: Prisma handles connection pooling automatically
5. **Query Optimization**: Use `select` to fetch only needed fields

---

## Security Considerations

1. **SQL Injection**: Prevented by Prisma's parameterized queries
2. **Cascade Deletes**: Carefully configured to maintain data integrity
3. **Soft Deletes**: Not implemented (can be added if needed)
4. **Audit Trail**: `createdAt` and `updatedAt` on all tables
5. **Data Validation**: Enforced at application level with Zod

---

## Future Enhancements

Potential schema additions:

- **Media Table**: For managing uploaded images
- **Revisions Table**: For post version history
- **Bookmarks Table**: For user-saved posts
- **Reactions Table**: For likes/reactions on posts
- **Notifications Table**: For user notifications
- **Analytics Table**: For tracking post metrics

---

## Schema Visualization

To visualize the schema:

```bash
npx prisma studio
```

This opens a web interface at `http://localhost:5555` where you can:
- View all tables and relationships
- Browse and edit data
- Run queries
- Inspect schema

---

## References

- [Prisma Schema Reference](https://www.prisma.io/docs/reference/api-reference/prisma-schema-reference)
- [PostgreSQL Documentation](https://www.postgresql.org/docs/)
- [Database Design Best Practices](https://www.prisma.io/dataguide/intro/database-glossary)
