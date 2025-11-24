# Agent 1: Frontend Foundation & UI Components

## Objective
Initialize Next.js 14+ project with TypeScript and build all core UI components and layout structure.

## Task Details

### 1. Project Initialization
```bash
npx create-next-app@latest blog-platform --typescript --tailwind --app --no-src-dir --import-alias "@/*"
cd blog-platform
```

### 2. Install Dependencies
```bash
npm install @radix-ui/react-icons class-variance-authority clsx tailwind-merge
npm install next-themes
npm install -D @types/node @types/react @types/react-dom
```

### 3. Setup shadcn/ui
```bash
npx shadcn-ui@latest init
```
Configure with:
- Style: Default
- Base color: Slate
- CSS variables: Yes

Install shadcn components:
```bash
npx shadcn-ui@latest add button card badge avatar input textarea label select dropdown-menu navigation-menu separator skeleton
```

### 4. Project Structure to Create
```
/app
  /layout.tsx (root layout with theme provider)
  /page.tsx (home page)
  /globals.css (Tailwind + custom styles)
  /blog
    /page.tsx (blog listing - placeholder)
    /[slug]
      /page.tsx (blog post - placeholder)
/components
  /ui (shadcn components - auto-generated)
  /layout
    /header.tsx
    /footer.tsx
    /nav.tsx
    /mobile-nav.tsx
    /theme-toggle.tsx
  /blog
    /post-card.tsx
    /post-grid.tsx
    /post-list.tsx
    /category-badge.tsx
    /tag-badge.tsx
  /common
    /loading-skeleton.tsx
    /error-boundary.tsx
/lib
  /utils.ts (cn utility)
  /fonts.ts (font configuration)
/styles
  /theme.ts (custom theme configuration)
/public
  /images (placeholder images)
```

### 5. Components to Build

#### Header Component (`components/layout/header.tsx`)
- Logo/site title
- Navigation menu (Home, Blog, About, Contact)
- Theme toggle button
- Mobile hamburger menu
- Responsive design (mobile-first)
- Sticky header on scroll

#### Footer Component (`components/layout/footer.tsx`)
- Site information
- Navigation links
- Social media icons (GitHub, Twitter, LinkedIn)
- Copyright notice
- Newsletter signup placeholder

#### Navigation Component (`components/layout/nav.tsx`)
- Desktop navigation with hover effects
- Active link highlighting
- Dropdown for categories (placeholder)

#### Mobile Navigation (`components/layout/mobile-nav.tsx`)
- Slide-out menu
- Close button
- Mobile-optimized links

#### Theme Toggle (`components/layout/theme-toggle.tsx`)
- Sun/moon icon toggle
- Smooth transition between themes
- Persist theme preference

#### Post Card (`components/blog/post-card.tsx`)
Props: title, excerpt, date, author, tags, image, slug
- Card with image
- Title and excerpt
- Author info with avatar
- Tags/categories
- Read more link
- Hover effects

#### Post Grid (`components/blog/post-grid.tsx`)
- Responsive grid layout (1-3 columns)
- Gap spacing
- Loading states

#### Category/Tag Badges (`components/blog/category-badge.tsx`, `tag-badge.tsx`)
- Colored badges
- Hover effects
- Click to filter

#### Loading Skeleton (`components/common/loading-skeleton.tsx`)
- Skeleton for post cards
- Skeleton for post content
- Animated shimmer effect

### 6. Layout Configuration

#### Root Layout (`app/layout.tsx`)
```typescript
import { ThemeProvider } from 'next-themes'
import Header from '@/components/layout/header'
import Footer from '@/components/layout/footer'
import { Inter } from 'next/font/google'

const inter = Inter({ subsets: ['latin'] })

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <div className="flex min-h-screen flex-col">
            <Header />
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
        </ThemeProvider>
      </body>
    </html>
  )
}
```

#### Home Page (`app/page.tsx`)
- Hero section with CTA
- Featured posts grid (3 posts)
- Recent posts list
- Categories overview
- Newsletter signup section

#### Blog Listing Page (`app/blog/page.tsx`)
- Page header with title
- Search bar placeholder
- Filter by category/tag (placeholder)
- Post grid with pagination placeholder
- Sidebar with categories and tags

### 7. Styling Requirements

#### Custom Theme (`styles/theme.ts`)
- Color palette (primary, secondary, accent)
- Typography scale
- Spacing system
- Border radius values
- Shadow definitions

#### Global Styles (`app/globals.css`)
- Tailwind directives
- Custom CSS variables
- Typography styles
- Smooth scrolling
- Focus styles for accessibility

### 8. Responsive Breakpoints
- Mobile: < 640px
- Tablet: 640px - 1024px
- Desktop: > 1024px

### 9. Accessibility Requirements
- Semantic HTML elements
- ARIA labels where needed
- Keyboard navigation support
- Focus indicators
- Alt text for images
- Color contrast compliance (WCAG AA)

### 10. Dark Mode Implementation
- Use next-themes
- CSS variables for colors
- Smooth transitions
- System preference detection
- Manual toggle override

### 11. Sample Data
Create mock data file (`lib/mock-data.ts`) with:
- 10 sample blog posts
- 5 categories
- 15 tags
- 3 authors

### 12. Testing Checklist
- [ ] All components render without errors
- [ ] Theme toggle works (light/dark/system)
- [ ] Navigation works on all screen sizes
- [ ] Mobile menu opens/closes properly
- [ ] All links are accessible
- [ ] Hover states work correctly
- [ ] Loading skeletons display properly
- [ ] TypeScript has no errors
- [ ] Build succeeds (`npm run build`)
- [ ] Dev server runs (`npm run dev`)

### 13. Completion Deliverables

Create `FRONTEND_COMPLETE.md` with:
1. List of all components created
2. Dependencies installed
3. File structure overview
4. Screenshots of:
   - Home page (light mode)
   - Home page (dark mode)
   - Blog listing page
   - Mobile navigation
5. Instructions for running the project
6. Any known issues or limitations
7. Next steps for integration

### 14. Environment Variables
Create `.env.local` template:
```
NEXT_PUBLIC_SITE_NAME="ASCII Blog"
NEXT_PUBLIC_SITE_URL="http://localhost:3000"
```

### 15. Configuration Files

#### `tailwind.config.ts`
- Extend theme with custom colors
- Add custom animations
- Configure dark mode

#### `next.config.js`
- Image domains configuration
- Experimental features if needed

### 16. Quality Standards
- All TypeScript types properly defined
- No `any` types
- Consistent naming conventions
- Component documentation with JSDoc
- Reusable and composable components
- Performance optimized (lazy loading, code splitting)

## Success Criteria
✅ Project builds without errors
✅ All UI components are functional
✅ Responsive design works on all devices
✅ Dark mode toggles correctly
✅ Navigation is accessible
✅ Code is well-typed and documented
✅ Mock data displays correctly
✅ Ready for integration with backend
