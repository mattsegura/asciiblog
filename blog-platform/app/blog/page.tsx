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
 * Blog listing page with search, filters, and sidebar
 */
export default function BlogPage() {
  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-3 space-y-8">
          {/* Page Header */}
          <div className="space-y-4">
            <h1 className="text-4xl font-bold tracking-tight">All Articles</h1>
            <p className="text-lg text-muted-foreground">
              Explore our collection of {blogPosts.length} articles on web development and design.
            </p>
          </div>

          {/* Search Bar */}
          <div className="relative">
            <MagnifyingGlassIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Search articles..."
              className="pl-10"
              aria-label="Search articles"
            />
          </div>

          {/* Posts Grid */}
          <PostGrid posts={blogPosts} />

          {/* Pagination Placeholder */}
          <div className="flex justify-center pt-8">
            <p className="text-sm text-muted-foreground">
              Showing all {blogPosts.length} articles
            </p>
          </div>
        </div>

        {/* Sidebar */}
        <aside className="space-y-6">
          {/* Categories */}
          <Card>
            <CardHeader>
              <CardTitle>Categories</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {categories.map((category) => {
                  const postCount = blogPosts.filter(
                    (post) => post.category.id === category.id
                  ).length;
                  
                  return (
                    <div
                      key={category.id}
                      className="flex items-center justify-between"
                    >
                      <CategoryBadge category={category} />
                      <span className="text-sm text-muted-foreground">
                        {postCount}
                      </span>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>

          {/* Popular Tags */}
          <Card>
            <CardHeader>
              <CardTitle>Popular Tags</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {tags.slice(0, 10).map((tag) => (
                  <a
                    key={tag.id}
                    href={`/blog/tag/${tag.slug}`}
                    className="text-sm px-3 py-1 rounded-full bg-muted hover:bg-accent transition-colors"
                  >
                    #{tag.name}
                  </a>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* About */}
          <Card>
            <CardHeader>
              <CardTitle>About This Blog</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                ASCII Blog is a platform for sharing knowledge about modern web development,
                best practices, and emerging technologies.
              </p>
            </CardContent>
          </Card>
        </aside>
      </div>
    </div>
  );
}
