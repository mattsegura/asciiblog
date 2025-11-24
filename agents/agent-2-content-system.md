# Agent 2: Blog Content System

## Objective
Implement MDX-based content management system with blog post rendering, syntax highlighting, and content utilities.

## Task Details

### 1. Install MDX Dependencies
```bash
npm install @next/mdx @mdx-js/loader @mdx-js/react @types/mdx
npm install rehype-highlight rehype-slug rehype-autolink-headings
npm install remark-gfm remark-math rehype-katex
npm install gray-matter reading-time
npm install date-fns
```

### 2. Configure MDX Support

#### `next.config.js`
```javascript
const withMDX = require('@next/mdx')({
  extension: /\.mdx?$/,
  options: {
    remarkPlugins: [require('remark-gfm'), require('remark-math')],
    rehypePlugins: [
      require('rehype-highlight'),
      require('rehype-slug'),
      [require('rehype-autolink-headings'), { behavior: 'wrap' }],
      require('rehype-katex')
    ],
  },
})

module.exports = withMDX({
  pageExtensions: ['ts', 'tsx', 'js', 'jsx', 'md', 'mdx'],
})
```

#### `mdx-components.tsx` (root level)
Custom MDX components for enhanced rendering

### 3. Content Structure

#### Directory Structure
```
/content
  /posts
    /2024
      /my-first-post.mdx
      /another-post.mdx
    /2025
      /latest-post.mdx
  /authors
    /john-doe.json
    /jane-smith.json
  /categories.json
  /tags.json
```

### 4. Frontmatter Schema

#### Blog Post Frontmatter
```yaml
---
title: "Post Title"
description: "Brief description for SEO"
date: "2025-11-23"
author: "john-doe"
categories: ["Technology", "Web Development"]
tags: ["nextjs", "react", "typescript"]
image: "/images/posts/post-image.jpg"
imageAlt: "Description of image"
featured: true
published: true
---
```

### 5. Content Utilities (`lib/content.ts`)

#### Functions to Implement
- `getAllPosts()` - Get all blog posts with frontmatter
- `getPostBySlug(slug)` - Get single post by slug
- `getPostsByCategory(category)` - Filter posts by category
- `getPostsByTag(tag)` - Filter posts by tag
- `getPostsByAuthor(author)` - Filter posts by author
- `getFeaturedPosts()` - Get featured posts
- `getRecentPosts(limit)` - Get recent posts
- `getRelatedPosts(post, limit)` - Get related posts based on tags/categories
- `getAllCategories()` - Get all unique categories
- `getAllTags()` - Get all unique tags
- `getPostsByYear()` - Group posts by year
- `searchPosts(query)` - Basic search functionality

#### Utility Functions
- `calculateReadingTime(content)` - Calculate reading time
- `generateTableOfContents(content)` - Extract headings for TOC
- `formatDate(date)` - Format dates consistently
- `sortPostsByDate(posts)` - Sort posts by date (newest first)
- `parseFrontmatter(fileContent)` - Parse MDX frontmatter

### 6. TypeScript Types (`types/blog.ts`)

```typescript
export interface Post {
  slug: string
  title: string
  description: string
  date: string
  author: Author
  categories: string[]
  tags: string[]
  image: string
  imageAlt: string
  featured: boolean
  published: boolean
  content: string
  readingTime: string
  tableOfContents?: TOCItem[]
}

export interface Author {
  id: string
  name: string
  bio: string
  avatar: string
  social: {
    twitter?: string
    github?: string
    linkedin?: string
    website?: string
  }
}

export interface TOCItem {
  id: string
  title: string
  level: number
}

export interface Category {
  name: string
  slug: string
  count: number
  description?: string
}

export interface Tag {
  name: string
  slug: string
  count: number
}
```

### 7. Blog Pages

#### Blog Listing Page (`app/blog/page.tsx`)
- Fetch all published posts
- Display in grid/list format
- Pagination (12 posts per page)
- Filter sidebar (categories, tags)
- Search bar
- Sort options (newest, oldest, popular)
- Loading states
- Empty states

#### Individual Post Page (`app/blog/[slug]/page.tsx`)
- Fetch post by slug
- Render MDX content
- Display author info
- Show categories and tags
- Reading time indicator
- Table of contents (sticky sidebar)
- Social share buttons
- Related posts section
- Comments placeholder
- Previous/Next post navigation
- Generate metadata for SEO

#### Category Page (`app/blog/category/[category]/page.tsx`)
- List all posts in category
- Category description
- Post count
- Pagination

#### Tag Page (`app/blog/tag/[tag]/page.tsx`)
- List all posts with tag
- Tag description
- Post count
- Pagination

#### Author Page (`app/blog/author/[author]/page.tsx`)
- Author bio and avatar
- Social links
- List of author's posts
- Post count

### 8. MDX Components (`components/mdx/`)

#### Custom Components
- `MDXImage` - Optimized image component
- `MDXCode` - Code block with copy button
- `MDXCallout` - Info/warning/error callouts
- `MDXTable` - Styled table component
- `MDXLink` - Enhanced link component
- `MDXHeading` - Heading with anchor links
- `MDXQuote` - Styled blockquote
- `MDXVideo` - Embedded video component

### 9. Blog Components (`components/blog/`)

#### Components to Build
- `PostContent` - Main content renderer
- `PostHeader` - Title, date, author, reading time
- `PostMeta` - Categories, tags, share buttons
- `AuthorCard` - Author info with avatar
- `TableOfContents` - Sticky TOC sidebar
- `RelatedPosts` - Related posts grid
- `PostNavigation` - Previous/Next links
- `ShareButtons` - Social share buttons
- `CodeBlock` - Syntax highlighted code with copy
- `Callout` - Alert/info boxes
- `PostImage` - Optimized post images

### 10. Syntax Highlighting

#### Setup Highlight.js or Prism
- Configure theme (light/dark mode support)
- Add line numbers
- Add copy button
- Support multiple languages
- Add language badge

#### Styles (`app/globals.css`)
```css
/* Code block styles */
/* Light mode syntax theme */
/* Dark mode syntax theme */
```

### 11. Sample Content

#### Create 10 Sample Posts
- Mix of technical and non-technical topics
- Various lengths (short, medium, long)
- Different categories and tags
- Include code blocks, images, lists, tables
- Some featured posts

#### Sample Authors (`content/authors/`)
- 3 author profiles with bios and avatars

#### Categories (`content/categories.json`)
```json
[
  {
    "name": "Web Development",
    "slug": "web-development",
    "description": "Articles about web development"
  },
  {
    "name": "JavaScript",
    "slug": "javascript",
    "description": "JavaScript tutorials and tips"
  }
]
```

### 12. Reading Time Calculation

#### Implementation
- Count words in content
- Average reading speed: 200-250 words/minute
- Display as "X min read"
- Cache calculation

### 13. Table of Contents Generation

#### Implementation
- Parse MDX content for headings (h2, h3)
- Generate nested structure
- Add anchor links
- Highlight active section on scroll
- Smooth scroll to section

### 14. SEO Optimization

#### Metadata Generation
- Dynamic page titles
- Meta descriptions from frontmatter
- Open Graph tags
- Twitter Card tags
- Canonical URLs
- Article structured data (JSON-LD)

#### `app/blog/[slug]/page.tsx` - generateMetadata
```typescript
export async function generateMetadata({ params }): Promise<Metadata> {
  const post = await getPostBySlug(params.slug)
  return {
    title: post.title,
    description: post.description,
    openGraph: {
      title: post.title,
      description: post.description,
      images: [post.image],
      type: 'article',
      publishedTime: post.date,
      authors: [post.author.name],
    },
  }
}
```

### 15. Static Generation

#### Implement Static Paths
```typescript
export async function generateStaticParams() {
  const posts = await getAllPosts()
  return posts.map((post) => ({
    slug: post.slug,
  }))
}
```

### 16. Error Handling

#### 404 Page for Missing Posts
- Custom 404 page
- Suggestions for similar posts
- Search functionality
- Link back to blog listing

### 17. Performance Optimization

- Lazy load images
- Code splitting for MDX components
- Cache parsed content
- Optimize reading time calculation
- Memoize expensive operations

### 18. Accessibility

- Semantic HTML in MDX components
- Alt text for all images
- ARIA labels for interactive elements
- Keyboard navigation for TOC
- Focus management

### 19. Testing Checklist

- [ ] MDX files parse correctly
- [ ] Frontmatter is extracted properly
- [ ] All posts display on listing page
- [ ] Individual post pages render
- [ ] Syntax highlighting works
- [ ] Reading time calculates correctly
- [ ] Table of contents generates
- [ ] Category/tag filtering works
- [ ] Author pages display
- [ ] Related posts show correctly
- [ ] SEO metadata is present
- [ ] Images load and optimize
- [ ] Code copy button works
- [ ] Dark mode syntax highlighting
- [ ] Mobile responsive
- [ ] TypeScript compiles without errors
- [ ] Build succeeds

### 20. Completion Deliverables

Create `CONTENT_SYSTEM_COMPLETE.md` with:
1. List of all content utilities created
2. Sample posts created (with links)
3. MDX components implemented
4. File structure overview
5. Screenshots of:
   - Blog listing page
   - Individual post page
   - Category page
   - Author page
   - Table of contents
   - Code blocks with syntax highlighting
6. Instructions for adding new posts
7. Content schema documentation
8. Any known issues or limitations
9. Integration notes for other agents

### 21. Environment Variables

Add to `.env.local`:
```
NEXT_PUBLIC_POSTS_PER_PAGE=12
NEXT_PUBLIC_READING_SPEED=250
```

### 22. Documentation

#### Create `docs/content-guide.md`
- How to write a new post
- Frontmatter options
- Available MDX components
- Image guidelines
- Code block usage
- SEO best practices

## Success Criteria

✅ MDX parsing works correctly
✅ All blog pages render without errors
✅ Syntax highlighting displays properly
✅ Reading time calculates accurately
✅ Table of contents generates and navigates
✅ SEO metadata is complete
✅ Sample content displays correctly
✅ TypeScript types are properly defined
✅ Performance is optimized
✅ Ready for integration with database and search
