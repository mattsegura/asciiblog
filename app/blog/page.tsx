import { PostGrid } from "@/components/blog/post-grid";
import { CategoryBadge } from "@/components/blog/category-badge";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { MagnifyingGlassIcon } from "@radix-ui/react-icons";
import { blogPosts, categories, tags } from "@/lib/mock-data";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Blog - ASCII Blog",
  description: "Browse all articles on web development, JavaScript, design, and more.",
};

/**
 * Blog listing page with ASCII/technical aesthetic
 */
export default function BlogPage() {
  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Technical Header */}
      <div className="flex justify-between items-center mb-8 text-xs text-white/40 font-mono tracking-widest border-b border-white/20 pb-4">
        <div>BLOG.INDEX</div>
        <div className="hidden md:block">TOTAL_ARTICLES: {blogPosts.length}</div>
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 bg-green-500 rounded-full pulse-dot"></span>
          <span>ACTIVE</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-3 space-y-8">
          {/* Page Header */}
          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <div className="text-xs text-white/40 font-mono tracking-widest">
                [ ARCHIVE ]
              </div>
              <div className="flex-1 h-px bg-white/20"></div>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight font-mono">
              ALL_ARTICLES
            </h1>
            <p className="text-white/60 font-mono text-sm tracking-wide">
              {'// Explore our collection of '}{blogPosts.length}{' articles'}
              <br />
              {'// Topics: Web Development, JavaScript, Design & More'}
            </p>
          </div>

          {/* Search Bar */}
          <div className="relative">
            <MagnifyingGlassIcon className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-white/40" />
            <Input
              type="search"
              placeholder="SEARCH_ARTICLES..."
              className="pl-12 h-12 border-white/40 bg-black text-white placeholder:text-white/40 font-mono tracking-wide focus-visible:ring-white/60"
              aria-label="Search articles"
            />
          </div>

          {/* Posts Grid */}
          <div className="border-t border-white/20 pt-8">
            <PostGrid posts={blogPosts} />
          </div>

          {/* Pagination */}
          <div className="flex justify-center pt-8 border-t border-white/20">
            <div className="text-sm text-white/40 font-mono flex items-center gap-4">
              <span>SHOWING</span>
              <span className="text-white/60">{blogPosts.length}</span>
              <span>ARTICLES</span>
              <div className="flex gap-1 ml-4">
                <span className="w-1 h-1 bg-white/40 rounded-full"></span>
                <span className="w-1 h-1 bg-white/40 rounded-full"></span>
                <span className="w-1 h-1 bg-white/40 rounded-full"></span>
              </div>
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <aside className="space-y-6">
          {/* Categories */}
          <Card className="bg-black border-white/20">
            <CardHeader className="border-b border-white/20">
              <CardTitle className="font-mono tracking-widest text-sm flex items-center gap-2">
                <span className="text-white/40">&gt;</span>
                CATEGORIES
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-6">
              <div className="space-y-3">
                {categories.map((category) => {
                  const postCount = blogPosts.filter(
                    (post) => post.category.id === category.id
                  ).length;
                  
                  return (
                    <div
                      key={category.id}
                      className="flex items-center justify-between group"
                    >
                      <CategoryBadge category={category} />
                      <span className="text-xs text-white/40 font-mono group-hover:text-white/60 transition-colors">
                        [{postCount.toString().padStart(2, '0')}]
                      </span>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>

          {/* Popular Tags */}
          <Card className="bg-black border-white/20">
            <CardHeader className="border-b border-white/20">
              <CardTitle className="font-mono tracking-widest text-sm flex items-center gap-2">
                <span className="text-white/40">&gt;</span>
                POPULAR_TAGS
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-6">
              <div className="flex flex-wrap gap-2">
                {tags.slice(0, 10).map((tag) => (
                  <a
                    key={tag.id}
                    href={`/blog/tag/${tag.slug}`}
                    className="text-xs px-3 py-1.5 border border-white/20 hover:border-white/40 hover:bg-white/5 transition-colors font-mono text-white/80"
                  >
                    #{tag.name}
                  </a>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* System Info */}
          <Card className="bg-black border-white/20">
            <CardHeader className="border-b border-white/20">
              <CardTitle className="font-mono tracking-widest text-sm flex items-center gap-2">
                <span className="text-white/40">&gt;</span>
                SYSTEM_INFO
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-6">
              <div className="space-y-3 text-xs text-white/60 font-mono">
                <div className="flex justify-between">
                  <span>VERSION:</span>
                  <span className="text-white/40">v2.0.1</span>
                </div>
                <div className="flex justify-between">
                  <span>STATUS:</span>
                  <span className="text-green-500 flex items-center gap-1">
                    <span className="w-1.5 h-1.5 bg-green-500 rounded-full pulse-dot"></span>
                    ONLINE
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>UPTIME:</span>
                  <span className="text-white/40">99.9%</span>
                </div>
                <div className="flex justify-between">
                  <span>LATENCY:</span>
                  <span className="text-white/40">45ms</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* About */}
          <Card className="bg-black border-white/20">
            <CardHeader className="border-b border-white/20">
              <CardTitle className="font-mono tracking-widest text-sm flex items-center gap-2">
                <span className="text-white/40">&gt;</span>
                ABOUT
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-6">
              <p className="text-sm text-white/60 font-mono leading-relaxed">
                {'// ASCII Terminal Blog'}
                <br />
                {'// A platform for sharing'}
                <br />
                {'// knowledge about modern'}
                <br />
                {'// web development, best'}
                <br />
                {'// practices, and emerging'}
                <br />
                {'// technologies.'}
              </p>
            </CardContent>
          </Card>
        </aside>
      </div>
    </div>
  );
}
