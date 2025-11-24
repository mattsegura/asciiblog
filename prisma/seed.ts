import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  console.log('🌱 Starting database seed...')

  // Clear existing data
  console.log('Clearing existing data...')
  await prisma.comment.deleteMany()
  await prisma.postTag.deleteMany()
  await prisma.postCategory.deleteMany()
  await prisma.post.deleteMany()
  await prisma.tag.deleteMany()
  await prisma.category.deleteMany()
  await prisma.author.deleteMany()

  // Create authors
  console.log('Creating authors...')
  const authors = await Promise.all([
    prisma.author.create({
      data: {
        name: 'John Doe',
        email: 'john@example.com',
        bio: 'Full-stack developer passionate about web technologies and open source.',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=John',
        socialLinks: {
          twitter: 'https://twitter.com/johndoe',
          github: 'https://github.com/johndoe',
          linkedin: 'https://linkedin.com/in/johndoe',
        },
      },
    }),
    prisma.author.create({
      data: {
        name: 'Jane Smith',
        email: 'jane@example.com',
        bio: 'UI/UX designer and frontend developer. Love creating beautiful user experiences.',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Jane',
        socialLinks: {
          twitter: 'https://twitter.com/janesmith',
          github: 'https://github.com/janesmith',
        },
      },
    }),
    prisma.author.create({
      data: {
        name: 'Mike Johnson',
        email: 'mike@example.com',
        bio: 'DevOps engineer and cloud architecture enthusiast.',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Mike',
        socialLinks: {
          github: 'https://github.com/mikejohnson',
          website: 'https://mikejohnson.dev',
        },
      },
    }),
  ])

  console.log(`✅ Created ${authors.length} authors`)

  // Create categories
  console.log('Creating categories...')
  const categories = await Promise.all([
    prisma.category.create({
      data: {
        name: 'Web Development',
        slug: 'web-development',
        description: 'Articles about modern web development practices and technologies.',
      },
    }),
    prisma.category.create({
      data: {
        name: 'JavaScript',
        slug: 'javascript',
        description: 'Deep dives into JavaScript and its ecosystem.',
      },
    }),
    prisma.category.create({
      data: {
        name: 'React',
        slug: 'react',
        description: 'Everything about React and its ecosystem.',
      },
    }),
    prisma.category.create({
      data: {
        name: 'DevOps',
        slug: 'devops',
        description: 'DevOps practices, tools, and methodologies.',
      },
    }),
    prisma.category.create({
      data: {
        name: 'Design',
        slug: 'design',
        description: 'UI/UX design principles and best practices.',
      },
    }),
  ])

  console.log(`✅ Created ${categories.length} categories`)

  // Create tags
  console.log('Creating tags...')
  const tags = await Promise.all([
    prisma.tag.create({ data: { name: 'TypeScript', slug: 'typescript' } }),
    prisma.tag.create({ data: { name: 'Next.js', slug: 'nextjs' } }),
    prisma.tag.create({ data: { name: 'React', slug: 'react' } }),
    prisma.tag.create({ data: { name: 'Node.js', slug: 'nodejs' } }),
    prisma.tag.create({ data: { name: 'CSS', slug: 'css' } }),
    prisma.tag.create({ data: { name: 'Tailwind', slug: 'tailwind' } }),
    prisma.tag.create({ data: { name: 'Docker', slug: 'docker' } }),
    prisma.tag.create({ data: { name: 'Kubernetes', slug: 'kubernetes' } }),
    prisma.tag.create({ data: { name: 'AWS', slug: 'aws' } }),
    prisma.tag.create({ data: { name: 'PostgreSQL', slug: 'postgresql' } }),
    prisma.tag.create({ data: { name: 'MongoDB', slug: 'mongodb' } }),
    prisma.tag.create({ data: { name: 'GraphQL', slug: 'graphql' } }),
    prisma.tag.create({ data: { name: 'REST API', slug: 'rest-api' } }),
    prisma.tag.create({ data: { name: 'Testing', slug: 'testing' } }),
    prisma.tag.create({ data: { name: 'Performance', slug: 'performance' } }),
    prisma.tag.create({ data: { name: 'Security', slug: 'security' } }),
    prisma.tag.create({ data: { name: 'UI/UX', slug: 'ui-ux' } }),
    prisma.tag.create({ data: { name: 'Accessibility', slug: 'accessibility' } }),
    prisma.tag.create({ data: { name: 'SEO', slug: 'seo' } }),
    prisma.tag.create({ data: { name: 'Best Practices', slug: 'best-practices' } }),
  ])

  console.log(`✅ Created ${tags.length} tags`)

  // Create posts
  console.log('Creating posts...')
  const posts = [
    {
      title: 'Getting Started with Next.js 14 and App Router',
      slug: 'getting-started-nextjs-14-app-router',
      excerpt: 'Learn how to build modern web applications with Next.js 14 and the new App Router.',
      content: `# Getting Started with Next.js 14 and App Router

Next.js 14 introduces powerful new features and improvements to the App Router. In this comprehensive guide, we'll explore how to build modern web applications using these cutting-edge tools.

## What's New in Next.js 14?

Next.js 14 brings several exciting features:

- **Turbopack**: Faster local development with Turbopack
- **Server Actions**: Simplified data mutations
- **Partial Prerendering**: Improved performance
- **Enhanced Metadata API**: Better SEO support

## Setting Up Your Project

\`\`\`bash
npx create-next-app@latest my-app
cd my-app
npm run dev
\`\`\`

## App Router Basics

The App Router uses a file-system based routing approach with special files like \`page.tsx\`, \`layout.tsx\`, and \`loading.tsx\`.

### Creating Your First Page

\`\`\`tsx
export default function HomePage() {
  return <h1>Welcome to Next.js 14!</h1>
}
\`\`\`

## Conclusion

Next.js 14 with App Router provides a powerful foundation for building modern web applications. Start exploring today!`,
      authorId: authors[0].id,
      categoryIds: [categories[0].id, categories[2].id],
      tagIds: [tags[1].id, tags[2].id, tags[0].id],
      published: true,
      readingTime: 8,
    },
    {
      title: 'Mastering TypeScript: Advanced Types and Patterns',
      slug: 'mastering-typescript-advanced-types',
      excerpt: 'Dive deep into TypeScript\'s advanced type system and learn powerful patterns.',
      content: `# Mastering TypeScript: Advanced Types and Patterns

TypeScript's type system is incredibly powerful. Let's explore advanced types and patterns that will level up your TypeScript skills.

## Utility Types

TypeScript provides several built-in utility types:

\`\`\`typescript
type Partial<T> = { [P in keyof T]?: T[P] }
type Required<T> = { [P in keyof T]-?: T[P] }
type Readonly<T> = { readonly [P in keyof T]: T[P] }
\`\`\`

## Conditional Types

\`\`\`typescript
type IsString<T> = T extends string ? true : false
\`\`\`

## Mapped Types

Create new types by transforming existing ones:

\`\`\`typescript
type Nullable<T> = { [P in keyof T]: T[P] | null }
\`\`\`

## Conclusion

Master these patterns to write more type-safe and maintainable code.`,
      authorId: authors[0].id,
      categoryIds: [categories[1].id],
      tagIds: [tags[0].id, tags[19].id],
      published: true,
      readingTime: 12,
    },
    {
      title: 'Building Scalable REST APIs with Node.js and Express',
      slug: 'building-scalable-rest-apis-nodejs',
      excerpt: 'Learn best practices for building production-ready REST APIs.',
      content: `# Building Scalable REST APIs with Node.js and Express

Building a scalable REST API requires careful planning and adherence to best practices. Let's explore how to build production-ready APIs.

## Project Structure

\`\`\`
src/
  ├── controllers/
  ├── models/
  ├── routes/
  ├── middleware/
  └── utils/
\`\`\`

## Error Handling

Implement centralized error handling:

\`\`\`javascript
app.use((err, req, res, next) => {
  console.error(err.stack)
  res.status(500).json({ error: 'Something went wrong!' })
})
\`\`\`

## Authentication

Use JWT for stateless authentication:

\`\`\`javascript
const token = jwt.sign({ userId: user.id }, process.env.JWT_SECRET)
\`\`\`

## Conclusion

Follow these patterns to build robust and scalable APIs.`,
      authorId: authors[2].id,
      categoryIds: [categories[0].id],
      tagIds: [tags[3].id, tags[12].id, tags[19].id],
      published: true,
      readingTime: 15,
    },
  ]

  const createdPosts = []
  for (const postData of posts) {
    const { categoryIds, tagIds, ...data } = postData
    const post = await prisma.post.create({
      data: {
        ...data,
        publishedAt: new Date(),
        categories: {
          create: categoryIds.map((categoryId) => ({
            category: { connect: { id: categoryId } },
          })),
        },
        tags: {
          create: tagIds.map((tagId) => ({
            tag: { connect: { id: tagId } },
          })),
        },
      },
    })
    createdPosts.push(post)
  }

  console.log(`✅ Created ${createdPosts.length} posts`)

  // Create comments
  console.log('Creating comments...')
  const comments = await Promise.all([
    prisma.comment.create({
      data: {
        content: 'Great article! Very helpful for understanding Next.js 14.',
        postId: createdPosts[0].id,
        authorId: authors[1].id,
        approved: true,
      },
    }),
    prisma.comment.create({
      data: {
        content: 'Thanks for sharing these TypeScript tips!',
        postId: createdPosts[1].id,
        authorId: authors[2].id,
        approved: true,
      },
    }),
  ])

  // Create a reply
  await prisma.comment.create({
    data: {
      content: 'Glad you found it useful!',
      postId: createdPosts[0].id,
      authorId: authors[0].id,
      parentId: comments[0].id,
      approved: true,
    },
  })

  console.log(`✅ Created ${comments.length + 1} comments`)

  console.log('✨ Database seeded successfully!')
}

main()
  .catch((e) => {
    console.error('Error seeding database:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
