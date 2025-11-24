# ASCII Blog - Modern Blog Platform

A modern, fully-featured blog platform built with Next.js 16, TypeScript, Tailwind CSS, and shadcn/ui.

## ✨ Features

- 🎨 **Modern UI** - Clean, professional design with smooth animations
- 🌓 **Dark Mode** - Full dark mode support with system preference detection
- 📱 **Responsive** - Mobile-first design that works on all devices
- ♿ **Accessible** - WCAG 2.1 AA compliant with semantic HTML
- ⚡ **Fast** - Optimized with Next.js 16 and static generation
- 🎯 **Type-Safe** - Full TypeScript coverage with strict mode
- 🧩 **Component Library** - Built with shadcn/ui components

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the application.

### Build for Production

```bash
# Create production build
npm run build

# Start production server
npm start
```

## 📁 Project Structure

```
blog-platform/
├── app/                    # Next.js app directory
│   ├── blog/              # Blog pages
│   ├── about/             # About page
│   ├── contact/           # Contact page
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Home page
├── components/            # React components
│   ├── blog/             # Blog-specific components
│   ├── layout/           # Layout components
│   ├── common/           # Shared components
│   └── ui/               # shadcn/ui components
├── lib/                  # Utilities and helpers
│   ├── types.ts          # TypeScript types
│   ├── mock-data.ts      # Sample data
│   └── utils.ts          # Utility functions
└── public/               # Static assets
```

## 🎨 Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **Components**: shadcn/ui (Radix UI)
- **Icons**: Radix Icons
- **Theme**: next-themes
- **Fonts**: Geist Sans & Geist Mono

## 📦 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Create production build
- `npm start` - Start production server
- `npm run lint` - Run ESLint

## 🎯 Features Implemented

### Pages
- ✅ Home page with hero and featured posts
- ✅ Blog listing with search and filters
- ✅ Individual blog post pages
- ✅ About page
- ✅ Contact page

### Components
- ✅ Responsive header with navigation
- ✅ Mobile slide-out menu
- ✅ Theme toggle (dark/light mode)
- ✅ Blog post cards with metadata
- ✅ Category and tag badges
- ✅ Loading skeletons
- ✅ Footer with social links

### Design Features
- ✅ Dark mode with smooth transitions
- ✅ Responsive design (mobile, tablet, desktop)
- ✅ Hover effects and animations
- ✅ Accessible navigation
- ✅ SEO-optimized metadata

## 🔧 Configuration

### Environment Variables

Copy `.env.local.example` to `.env.local` and update values:

```env
NEXT_PUBLIC_SITE_NAME="ASCII Blog"
NEXT_PUBLIC_SITE_URL="http://localhost:3000"
```

### Customization

- **Colors**: Edit `app/globals.css` CSS variables
- **Fonts**: Modify `app/layout.tsx` font imports
- **Components**: Customize in `components/` directory
- **Mock Data**: Update `lib/mock-data.ts`

## 📝 Mock Data

The project includes sample data for development:
- 10 blog posts
- 5 categories
- 15 tags
- 3 authors

Replace with real data by implementing API endpoints or CMS integration.

## 🚧 Next Steps

This is the frontend foundation. To complete the blog platform:

1. **Backend Integration** - Connect to a database and API
2. **Content Management** - Implement CMS or Markdown support
3. **Search** - Add full-text search functionality
4. **Comments** - Implement comment system
5. **Authentication** - Add user authentication
6. **Analytics** - Integrate analytics tracking

## 📚 Documentation

- [Frontend Completion Report](./FRONTEND_COMPLETE.md) - Detailed implementation documentation
- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [shadcn/ui Documentation](https://ui.shadcn.com)

## 🤝 Contributing

This project is part of a larger blog platform implementation. See the main project documentation for contribution guidelines.

## 📄 License

This project is part of the ASCII Blog platform.

## 🙏 Acknowledgments

- Built with [Next.js](https://nextjs.org/)
- UI components from [shadcn/ui](https://ui.shadcn.com)
- Icons from [Radix Icons](https://www.radix-ui.com/icons)
- Styled with [Tailwind CSS](https://tailwindcss.com)

---

**Built with ❤️ using modern web technologies**
