# Modern Blog Platform

A full-featured blog platform built with Next.js 14, TypeScript, Prisma, and PostgreSQL.

## 🚀 Features

- ✅ **Modern Stack**: Next.js 14 with App Router, TypeScript, Tailwind CSS
- ✅ **Database**: PostgreSQL with Prisma ORM
- ✅ **RESTful API**: Complete CRUD operations for posts, categories, tags, and comments
- ✅ **Server Actions**: Next.js server actions for data mutations
- ✅ **Validation**: Zod schema validation for all inputs
- ✅ **Type Safety**: Full TypeScript support with Prisma-generated types
- ✅ **Comments System**: Nested comments with threading support
- ✅ **Categories & Tags**: Flexible content organization
- ✅ **Search**: Full-text search across posts
- ✅ **Pagination**: Efficient pagination for all list endpoints
- ✅ **Error Handling**: Comprehensive error handling with proper HTTP status codes

## 📋 Prerequisites

- Node.js 18+ 
- PostgreSQL 14+
- npm or yarn

## 🛠️ Installation

### 1. Clone the repository

```bash
git clone <repository-url>
cd blog
```

### 2. Install dependencies

```bash
npm install
```

### 3. Set up environment variables

Copy the example environment file:

```bash
cp .env.example .env
```

Update `.env` with your database credentials:

```env
DATABASE_URL="postgresql://username:password@localhost:5432/blog_db?schema=public"
NEXT_PUBLIC_APP_URL="http://localhost:3000"
```

### 4. Set up the database

#### Option A: Using Docker (Recommended)

```bash
# Start PostgreSQL container
docker run --name blog-postgres \
  -e POSTGRES_USER=postgres \
  -e POSTGRES_PASSWORD=postgres \
  -e POSTGRES_DB=blog_db \
  -p 5432:5432 \
  -d postgres:14
```

#### Option B: Local PostgreSQL

Install PostgreSQL locally and create a database:

```sql
CREATE DATABASE blog_db;
```

### 5. Run database migrations

```bash
npm run db:push
```

This will create all the necessary tables in your database.

### 6. Seed the database (Optional)

Populate the database with sample data:

```bash
npm run db:seed
```

This creates:
- 3 sample authors
- 5 categories
- 20 tags
- 3 blog posts with content
- Sample comments

### 7. Start the development server

```bash
npm run dev
```

The application will be available at `http://localhost:3000`

## 📁 Project Structure

```
blog/
├── app/                      # Next.js App Router
│   ├── api/                  # API routes
│   │   ├── posts/           # Posts endpoints
│   │   ├── categories/      # Categories endpoints
│   │   ├── tags/            # Tags endpoints
│   │   └── comments/        # Comments endpoints
│   ├── layout.tsx           # Root layout
│   ├── page.tsx             # Home page
│   └── globals.css          # Global styles
├── lib/                      # Shared utilities
│   ├── actions/             # Server actions
│   │   ├── posts.ts
│   │   ├── comments.ts
│   │   ├── categories.ts
│   │   └── tags.ts
│   ├── db/                  # Database utilities
│   │   ├── client.ts        # Prisma client
│   │   ├── queries.ts       # Reusable queries
│   │   └── types.ts         # Type definitions
│   ├── validations/         # Zod schemas
│   │   ├── post.ts
│   │   ├── comment.ts
│   │   ├── category.ts
│   │   ├── tag.ts
│   │   └── author.ts
│   └── api-response.ts      # API response helpers
├── prisma/                   # Prisma configuration
│   ├── schema.prisma        # Database schema
│   └── seed.ts              # Seed script
├── docs/                     # Documentation
│   └── API.md               # API documentation
├── .env                      # Environment variables
├── .env.example             # Example environment file
├── next.config.js           # Next.js configuration
├── tailwind.config.ts       # Tailwind configuration
├── tsconfig.json            # TypeScript configuration
└── package.json             # Dependencies and scripts
```

## 🗄️ Database Schema

### Tables

- **authors** - Blog authors/users
- **posts** - Blog posts
- **categories** - Post categories
- **tags** - Post tags
- **post_categories** - Many-to-many junction table
- **post_tags** - Many-to-many junction table
- **comments** - Post comments with threading support

### Relationships

- One author has many posts
- One post belongs to one author
- Posts have many categories (many-to-many)
- Posts have many tags (many-to-many)
- Posts have many comments
- Comments can have nested replies (self-referential)

## 🔌 API Endpoints

### Posts

- `GET /api/posts` - List posts (with pagination, filters)
- `POST /api/posts` - Create post
- `GET /api/posts/:id` - Get single post
- `PUT /api/posts/:id` - Update post
- `DELETE /api/posts/:id` - Delete post

### Categories

- `GET /api/categories` - List all categories
- `POST /api/categories` - Create category
- `GET /api/categories/:id` - Get single category
- `PUT /api/categories/:id` - Update category
- `DELETE /api/categories/:id` - Delete category

### Tags

- `GET /api/tags` - List all tags
- `POST /api/tags` - Create tag
- `GET /api/tags/:id` - Get single tag
- `PUT /api/tags/:id` - Update tag
- `DELETE /api/tags/:id` - Delete tag

### Comments

- `GET /api/comments` - List comments (with filters)
- `POST /api/comments` - Create comment
- `GET /api/comments/:id` - Get single comment
- `PUT /api/comments/:id` - Update comment
- `DELETE /api/comments/:id` - Delete comment

See [API Documentation](./docs/API.md) for detailed endpoint information.

## 🧪 Available Scripts

```bash
# Development
npm run dev              # Start development server
npm run build            # Build for production
npm run start            # Start production server
npm run lint             # Run ESLint

# Database
npm run db:generate      # Generate Prisma client
npm run db:push          # Push schema to database
npm run db:migrate       # Create and run migrations
npm run db:seed          # Seed database with sample data
```

## 🔐 Security Features

- **Input Validation**: All inputs validated with Zod schemas
- **SQL Injection Prevention**: Parameterized queries via Prisma
- **Type Safety**: Full TypeScript coverage
- **Error Handling**: Sanitized error messages (no sensitive data exposure)

## 🚧 Roadmap

- [ ] Authentication (NextAuth.js)
- [ ] Authorization (Role-based access control)
- [ ] Image upload and optimization
- [ ] MDX support for rich content
- [ ] Full-text search with Algolia
- [ ] RSS feed generation
- [ ] Sitemap generation
- [ ] SEO optimization
- [ ] Rate limiting
- [ ] Caching layer
- [ ] Email notifications
- [ ] Social sharing
- [ ] Analytics integration

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📝 License

This project is licensed under the ISC License.

## 🙏 Acknowledgments

- Next.js team for the amazing framework
- Prisma team for the excellent ORM
- Vercel for hosting and deployment tools

## 📧 Support

For issues or questions, please open an issue on the GitHub repository.

---

Built with ❤️ using Next.js 14, TypeScript, and Prisma
