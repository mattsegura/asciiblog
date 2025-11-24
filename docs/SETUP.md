# Setup Guide

This guide will walk you through setting up the blog platform from scratch.

## Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** 18.x or higher ([Download](https://nodejs.org/))
- **PostgreSQL** 14.x or higher ([Download](https://www.postgresql.org/download/))
- **Git** ([Download](https://git-scm.com/downloads))
- A code editor (VS Code recommended)

## Step-by-Step Setup

### 1. Database Setup

#### Option A: Using Docker (Easiest)

If you have Docker installed:

```bash
# Pull and run PostgreSQL container
docker run --name blog-postgres \
  -e POSTGRES_USER=postgres \
  -e POSTGRES_PASSWORD=postgres \
  -e POSTGRES_DB=blog_db \
  -p 5432:5432 \
  -d postgres:14

# Verify it's running
docker ps
```

#### Option B: Local PostgreSQL Installation

1. Install PostgreSQL from the official website
2. Start PostgreSQL service
3. Create a database:

```bash
# Connect to PostgreSQL
psql -U postgres

# Create database
CREATE DATABASE blog_db;

# Exit
\q
```

#### Option C: Using Supabase (Cloud)

1. Go to [supabase.com](https://supabase.com)
2. Create a new project
3. Get your connection string from Project Settings > Database
4. Use the connection string in your `.env` file

### 2. Project Setup

```bash
# Navigate to project directory
cd blog

# Install dependencies
npm install

# This will install:
# - Next.js 15
# - React 19
# - Prisma
# - Zod
# - TypeScript
# - Tailwind CSS
# - And all other dependencies
```

### 3. Environment Configuration

Create a `.env` file in the root directory:

```bash
cp .env.example .env
```

Edit `.env` with your database credentials:

```env
# For local PostgreSQL
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/blog_db?schema=public"

# For Supabase
# DATABASE_URL="postgresql://postgres:[YOUR-PASSWORD]@db.[YOUR-PROJECT-REF].supabase.co:5432/postgres"

# Application URL
NEXT_PUBLIC_APP_URL="http://localhost:3000"
```

### 4. Database Migration

Generate Prisma client and push schema to database:

```bash
# Generate Prisma client
npm run db:generate

# Push schema to database (creates all tables)
npm run db:push
```

You should see output like:

```
✔ Generated Prisma Client
✔ The database is now in sync with the Prisma schema
```

### 5. Seed Database (Optional but Recommended)

Populate the database with sample data:

```bash
npm run db:seed
```

This creates:
- **3 Authors**: John Doe, Jane Smith, Mike Johnson
- **5 Categories**: Web Development, JavaScript, React, DevOps, Design
- **20 Tags**: TypeScript, Next.js, React, Node.js, CSS, etc.
- **3 Blog Posts**: With full content and metadata
- **Sample Comments**: Including nested replies

### 6. Start Development Server

```bash
npm run dev
```

The application will start at `http://localhost:3000`

### 7. Verify Installation

Test the API endpoints:

```bash
# Get all posts
curl http://localhost:3000/api/posts

# Get all categories
curl http://localhost:3000/api/categories

# Get all tags
curl http://localhost:3000/api/tags
```

You should receive JSON responses with the seeded data.

## Troubleshooting

### Database Connection Issues

**Error**: `Can't reach database server`

**Solutions**:
1. Verify PostgreSQL is running:
   ```bash
   # For Docker
   docker ps
   
   # For local installation
   # macOS
   brew services list
   
   # Linux
   sudo systemctl status postgresql
   ```

2. Check your DATABASE_URL in `.env`
3. Ensure the database exists:
   ```bash
   psql -U postgres -l
   ```

### Prisma Client Issues

**Error**: `@prisma/client did not initialize yet`

**Solution**:
```bash
npm run db:generate
```

### Port Already in Use

**Error**: `Port 3000 is already in use`

**Solution**:
```bash
# Kill the process using port 3000
# macOS/Linux
lsof -ti:3000 | xargs kill -9

# Or use a different port
PORT=3001 npm run dev
```

### Migration Issues

**Error**: `Migration failed`

**Solution**:
```bash
# Reset database (WARNING: This deletes all data)
npx prisma migrate reset

# Then push schema again
npm run db:push

# Re-seed if needed
npm run db:seed
```

## Development Workflow

### Making Schema Changes

1. Edit `prisma/schema.prisma`
2. Push changes to database:
   ```bash
   npm run db:push
   ```
3. Regenerate Prisma client:
   ```bash
   npm run db:generate
   ```

### Creating Migrations (Production)

For production, use migrations instead of `db:push`:

```bash
# Create a migration
npx prisma migrate dev --name add_new_field

# Apply migrations in production
npx prisma migrate deploy
```

### Viewing Database

Use Prisma Studio to view and edit data:

```bash
npx prisma studio
```

This opens a web interface at `http://localhost:5555`

## IDE Setup (VS Code)

### Recommended Extensions

1. **Prisma** - Syntax highlighting for Prisma schema
2. **ESLint** - Code linting
3. **Prettier** - Code formatting
4. **Tailwind CSS IntelliSense** - Tailwind class autocomplete
5. **TypeScript Vue Plugin (Volar)** - Better TypeScript support

### VS Code Settings

Create `.vscode/settings.json`:

```json
{
  "editor.formatOnSave": true,
  "editor.defaultFormatter": "esbenp.prettier-vscode",
  "editor.codeActionsOnSave": {
    "source.fixAll.eslint": true
  },
  "[prisma]": {
    "editor.defaultFormatter": "Prisma.prisma"
  }
}
```

## Testing the API

### Using curl

```bash
# Create a post
curl -X POST http://localhost:3000/api/posts \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Test Post",
    "slug": "test-post",
    "content": "This is a test post",
    "authorId": "YOUR_AUTHOR_ID",
    "published": true
  }'

# Get posts with pagination
curl "http://localhost:3000/api/posts?page=1&limit=5"

# Search posts
curl "http://localhost:3000/api/posts?search=next.js"
```

### Using Postman/Insomnia

1. Import the API endpoints from `docs/API.md`
2. Set base URL to `http://localhost:3000/api`
3. Test each endpoint

## Production Deployment

### Vercel (Recommended)

1. Push code to GitHub
2. Import project in Vercel
3. Add environment variables in Vercel dashboard
4. Deploy

### Environment Variables for Production

```env
DATABASE_URL="your-production-database-url"
NEXT_PUBLIC_APP_URL="https://yourdomain.com"
```

### Database Migration in Production

```bash
# Run migrations
npx prisma migrate deploy

# Generate Prisma client
npx prisma generate
```

## Next Steps

1. **Explore the API**: Check out `docs/API.md` for complete API documentation
2. **Build Frontend**: Create pages to display posts, categories, and tags
3. **Add Authentication**: Implement NextAuth.js for user authentication
4. **Customize**: Modify the schema and add your own features

## Getting Help

- Check the [API Documentation](./API.md)
- Review the [README](../README.md)
- Open an issue on GitHub
- Check Prisma documentation: https://www.prisma.io/docs
- Check Next.js documentation: https://nextjs.org/docs

## Common Commands Reference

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
npx prisma studio              # Open Prisma Studio

# Utilities
npm run lint                   # Run ESLint
npx prisma format              # Format schema file
npx prisma validate            # Validate schema
```

---

You're all set! Happy coding! 🚀
