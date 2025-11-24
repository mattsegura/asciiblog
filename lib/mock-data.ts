import type { Author, Category, Tag, BlogPost } from "./types";

/**
 * Mock data for development and testing
 * Includes authors, categories, tags, and blog posts
 */

// Authors
export const authors: Author[] = [
  {
    id: "1",
    name: "Sarah Johnson",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah",
    bio: "Full-stack developer and tech writer passionate about web technologies and open source.",
    social: {
      twitter: "https://twitter.com/sarahjohnson",
      github: "https://github.com/sarahjohnson",
      linkedin: "https://linkedin.com/in/sarahjohnson",
    },
  },
  {
    id: "2",
    name: "Michael Chen",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Michael",
    bio: "Frontend architect specializing in React and TypeScript. Coffee enthusiast.",
    social: {
      twitter: "https://twitter.com/michaelchen",
      github: "https://github.com/michaelchen",
    },
  },
  {
    id: "3",
    name: "Emily Rodriguez",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Emily",
    bio: "UX engineer and design systems advocate. Building accessible web experiences.",
    social: {
      github: "https://github.com/emilyrodriguez",
      linkedin: "https://linkedin.com/in/emilyrodriguez",
    },
  },
];

// Categories
export const categories: Category[] = [
  {
    id: "1",
    name: "Web Development",
    slug: "web-development",
    description: "Articles about modern web development practices and technologies",
    color: "#3b82f6",
  },
  {
    id: "2",
    name: "JavaScript",
    slug: "javascript",
    description: "Deep dives into JavaScript and its ecosystem",
    color: "#f59e0b",
  },
  {
    id: "3",
    name: "Design",
    slug: "design",
    description: "UI/UX design principles and best practices",
    color: "#ec4899",
  },
  {
    id: "4",
    name: "DevOps",
    slug: "devops",
    description: "Deployment, CI/CD, and infrastructure topics",
    color: "#10b981",
  },
  {
    id: "5",
    name: "Career",
    slug: "career",
    description: "Career advice and professional development",
    color: "#8b5cf6",
  },
];

// Tags
export const tags: Tag[] = [
  { id: "1", name: "React", slug: "react" },
  { id: "2", name: "TypeScript", slug: "typescript" },
  { id: "3", name: "Next.js", slug: "nextjs" },
  { id: "4", name: "Tailwind CSS", slug: "tailwind-css" },
  { id: "5", name: "Node.js", slug: "nodejs" },
  { id: "6", name: "CSS", slug: "css" },
  { id: "7", name: "Performance", slug: "performance" },
  { id: "8", name: "Accessibility", slug: "accessibility" },
  { id: "9", name: "Testing", slug: "testing" },
  { id: "10", name: "API", slug: "api" },
  { id: "11", name: "Database", slug: "database" },
  { id: "12", name: "Docker", slug: "docker" },
  { id: "13", name: "Git", slug: "git" },
  { id: "14", name: "UI/UX", slug: "ui-ux" },
  { id: "15", name: "Best Practices", slug: "best-practices" },
];

// Blog Posts
export const blogPosts: BlogPost[] = [
  {
    id: "1",
    title: "Building Modern Web Applications with Next.js 14",
    slug: "building-modern-web-apps-nextjs-14",
    excerpt: "Explore the latest features in Next.js 14 and learn how to build performant, scalable web applications with the App Router.",
    content: "Full content would go here...",
    coverImage: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&h=400&fit=crop",
    author: authors[0],
    category: categories[0],
    tags: [tags[0], tags[2], tags[1]],
    publishedAt: "2024-01-15T10:00:00Z",
    readingTime: 8,
    featured: true,
  },
  {
    id: "2",
    title: "TypeScript Best Practices for Large-Scale Applications",
    slug: "typescript-best-practices-large-scale",
    excerpt: "Learn essential TypeScript patterns and practices to maintain code quality in enterprise applications.",
    content: "Full content would go here...",
    coverImage: "https://images.unsplash.com/photo-1516116216624-53e697fedbea?w=800&h=400&fit=crop",
    author: authors[1],
    category: categories[1],
    tags: [tags[1], tags[14], tags[0]],
    publishedAt: "2024-01-12T14:30:00Z",
    readingTime: 12,
    featured: true,
  },
  {
    id: "3",
    title: "Mastering Tailwind CSS: Advanced Techniques",
    slug: "mastering-tailwind-css-advanced",
    excerpt: "Take your Tailwind CSS skills to the next level with these advanced techniques and custom configurations.",
    content: "Full content would go here...",
    coverImage: "https://images.unsplash.com/photo-1507721999472-8ed4421c4af2?w=800&h=400&fit=crop",
    author: authors[2],
    category: categories[2],
    tags: [tags[3], tags[5], tags[13]],
    publishedAt: "2024-01-10T09:15:00Z",
    readingTime: 6,
    featured: true,
  },
  {
    id: "4",
    title: "Building Accessible React Components",
    slug: "building-accessible-react-components",
    excerpt: "A comprehensive guide to creating accessible React components that work for everyone.",
    content: "Full content would go here...",
    coverImage: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&h=400&fit=crop",
    author: authors[2],
    category: categories[0],
    tags: [tags[0], tags[7], tags[14]],
    publishedAt: "2024-01-08T11:00:00Z",
    readingTime: 10,
  },
  {
    id: "5",
    title: "Optimizing Web Performance: A Complete Guide",
    slug: "optimizing-web-performance-guide",
    excerpt: "Learn how to identify and fix performance bottlenecks in your web applications.",
    content: "Full content would go here...",
    coverImage: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=400&fit=crop",
    author: authors[0],
    category: categories[0],
    tags: [tags[6], tags[2], tags[0]],
    publishedAt: "2024-01-05T16:45:00Z",
    readingTime: 15,
  },
  {
    id: "6",
    title: "Docker for Frontend Developers",
    slug: "docker-for-frontend-developers",
    excerpt: "Demystifying Docker and containerization for frontend developers.",
    content: "Full content would go here...",
    coverImage: "https://images.unsplash.com/photo-1605745341112-85968b19335b?w=800&h=400&fit=crop",
    author: authors[1],
    category: categories[3],
    tags: [tags[11], tags[4], tags[14]],
    publishedAt: "2024-01-03T13:20:00Z",
    readingTime: 9,
  },
  {
    id: "7",
    title: "Modern CSS Layout Techniques",
    slug: "modern-css-layout-techniques",
    excerpt: "Explore Grid, Flexbox, and Container Queries for building responsive layouts.",
    content: "Full content would go here...",
    coverImage: "https://images.unsplash.com/photo-1523437113738-bbd3cc89fb19?w=800&h=400&fit=crop",
    author: authors[2],
    category: categories[2],
    tags: [tags[5], tags[13], tags[14]],
    publishedAt: "2024-01-01T10:00:00Z",
    readingTime: 7,
  },
  {
    id: "8",
    title: "Testing React Applications with Vitest",
    slug: "testing-react-applications-vitest",
    excerpt: "A practical guide to testing React components and hooks with Vitest.",
    content: "Full content would go here...",
    coverImage: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=400&fit=crop",
    author: authors[1],
    category: categories[1],
    tags: [tags[0], tags[8], tags[1]],
    publishedAt: "2023-12-28T15:30:00Z",
    readingTime: 11,
  },
  {
    id: "9",
    title: "Career Growth as a Frontend Developer",
    slug: "career-growth-frontend-developer",
    excerpt: "Strategies and tips for advancing your career in frontend development.",
    content: "Full content would go here...",
    coverImage: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&h=400&fit=crop",
    author: authors[0],
    category: categories[4],
    tags: [tags[14]],
    publishedAt: "2023-12-25T09:00:00Z",
    readingTime: 5,
  },
  {
    id: "10",
    title: "Building RESTful APIs with Node.js",
    slug: "building-restful-apis-nodejs",
    excerpt: "Learn how to design and implement robust RESTful APIs using Node.js and Express.",
    content: "Full content would go here...",
    coverImage: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&h=400&fit=crop",
    author: authors[1],
    category: categories[0],
    tags: [tags[4], tags[9], tags[10]],
    publishedAt: "2023-12-22T12:00:00Z",
    readingTime: 13,
  },
];

// Helper functions
export function getFeaturedPosts(): BlogPost[] {
  return blogPosts.filter((post) => post.featured);
}

export function getRecentPosts(limit: number = 6): BlogPost[] {
  return blogPosts
    .sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime())
    .slice(0, limit);
}

export function getPostBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find((post) => post.slug === slug);
}

export function getPostsByCategory(categorySlug: string): BlogPost[] {
  return blogPosts.filter((post) => post.category.slug === categorySlug);
}

export function getPostsByTag(tagSlug: string): BlogPost[] {
  return blogPosts.filter((post) => post.tags.some((tag) => tag.slug === tagSlug));
}

export function getPostsByAuthor(authorId: string): BlogPost[] {
  return blogPosts.filter((post) => post.author.id === authorId);
}
