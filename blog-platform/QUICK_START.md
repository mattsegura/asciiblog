# Quick Start Guide - ASCII Blog

Get up and running with the ASCII Blog platform in under 5 minutes!

## 🚀 Installation

```bash
# Navigate to the project
cd blog-platform

# Install dependencies (if not already done)
npm install

# Start the development server
npm run dev
```

Open your browser to [http://localhost:3000](http://localhost:3000)

## 📱 What You'll See

### Home Page (/)
- Hero section with gradient text
- 3 featured blog posts
- 6 recent blog posts
- Newsletter signup section

### Blog Listing (/blog)
- All 10 blog posts in a grid
- Search bar (placeholder)
- Sidebar with categories and tags

### Individual Post (/blog/[slug])
- Full article layout
- Author information
- Tags and metadata
- Example: [/blog/building-modern-web-apps-nextjs-14](http://localhost:3000/blog/building-modern-web-apps-nextjs-14)

### Other Pages
- About: [/about](http://localhost:3000/about)
- Contact: [/contact](http://localhost:3000/contact)

## 🎨 Try These Features

### Dark Mode
Click the sun/moon icon in the header to toggle between light and dark themes.

### Mobile Menu
Resize your browser to mobile width (< 640px) and click the hamburger menu.

### Navigation
Click through the navigation links to explore all pages.

### Post Cards
Hover over post cards to see smooth animations and effects.

## 🛠️ Development Commands

```bash
# Development server with hot reload
npm run dev

# Production build
npm run build

# Start production server
npm start

# Run linter
npm run lint

# Type checking
npx tsc --noEmit
```

## 📝 Customization

### Change Site Name
Edit `app/layout.tsx`:
```typescript
export const metadata: Metadata = {
  title: "Your Blog Name",
  // ...
}
```

### Modify Colors
Edit `app/globals.css` CSS variables:
```css
:root {
  --primary: oklch(0.205 0 0);
  /* ... */
}
```

### Add New Posts
Edit `lib/mock-data.ts`:
```typescript
export const blogPosts: BlogPost[] = [
  {
    id: "11",
    title: "Your New Post",
    // ...
  }
]
```

### Update Navigation
Edit `components/layout/nav.tsx`:
```typescript
const navItems: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Your Link", href: "/your-page" },
  // ...
]
```

## 🎯 Key Files to Know

- `app/page.tsx` - Home page
- `app/blog/page.tsx` - Blog listing
- `app/blog/[slug]/page.tsx` - Individual posts
- `lib/mock-data.ts` - Sample data
- `lib/types.ts` - TypeScript types
- `components/layout/header.tsx` - Header component
- `app/globals.css` - Global styles

## 🐛 Troubleshooting

### Port Already in Use
```bash
# Kill process on port 3000
lsof -ti:3000 | xargs kill -9

# Or use a different port
npm run dev -- -p 3001
```

### Build Errors
```bash
# Clear Next.js cache
rm -rf .next

# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install
```

### TypeScript Errors
```bash
# Check for errors
npx tsc --noEmit

# Restart TypeScript server in VS Code
Cmd+Shift+P > "TypeScript: Restart TS Server"
```

## 📚 Next Steps

1. **Explore the Code**: Check out the components in `components/`
2. **Read Documentation**: See `FRONTEND_COMPLETE.md` for details
3. **Customize Design**: Modify colors, fonts, and layouts
4. **Add Content**: Update mock data with your own posts
5. **Integrate Backend**: Connect to a real database and API

## 🎓 Learning Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [shadcn/ui Components](https://ui.shadcn.com)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)

## 💡 Tips

- Use the browser DevTools to inspect components
- Check the console for any warnings or errors
- Test responsive design using DevTools device emulation
- Try keyboard navigation (Tab, Enter, Escape)
- Test dark mode in different lighting conditions

## 🎉 You're Ready!

The blog platform is fully functional and ready for development. Start customizing and building your blog!

---

**Need Help?** Check the documentation files:
- `README.md` - Project overview
- `FRONTEND_COMPLETE.md` - Detailed implementation docs
- `AGENT_1_COMPLETION_SUMMARY.md` - Completion summary

**Happy Coding! 🚀**
