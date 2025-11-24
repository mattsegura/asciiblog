import Link from "next/link";
import { Button } from "@/components/ui/button";
import { PostGrid } from "@/components/blog/post-grid";
import { PostCard } from "@/components/blog/post-card";
import { ArrowRightIcon } from "@radix-ui/react-icons";
import { getFeaturedPosts, getRecentPosts } from "@/lib/mock-data";

/**
 * Home page with hero section, featured posts, and recent posts
 */
export default function HomePage() {
  const featuredPosts = getFeaturedPosts();
  const recentPosts = getRecentPosts(6);

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-b from-muted/50 to-background py-20 md:py-32">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight">
              Welcome to{" "}
              <span className="bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
                ASCII Blog
              </span>
            </h1>
            <p className="text-xl text-muted-foreground">
              Discover insights on modern web development, JavaScript, design, and more.
              Join our community of developers and designers.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <Button asChild size="lg">
                <Link href="/blog">
                  Explore Articles
                  <ArrowRightIcon className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link href="/about">Learn More</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Posts Section */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-3xl font-bold tracking-tight">Featured Posts</h2>
              <p className="text-muted-foreground mt-2">
                Hand-picked articles you shouldn't miss
              </p>
            </div>
          </div>
          <PostGrid posts={featuredPosts} featured />
        </div>
      </section>

      {/* Recent Posts Section */}
      <section className="py-16 md:py-24 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-3xl font-bold tracking-tight">Recent Posts</h2>
              <p className="text-muted-foreground mt-2">
                Latest articles from our blog
              </p>
            </div>
            <Button asChild variant="ghost">
              <Link href="/blog">
                View All
                <ArrowRightIcon className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
          <PostGrid posts={recentPosts} />
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mx-auto text-center space-y-6 bg-muted/50 rounded-lg p-8 md:p-12">
            <h2 className="text-3xl font-bold tracking-tight">
              Stay Updated
            </h2>
            <p className="text-muted-foreground">
              Subscribe to our newsletter and get the latest articles delivered to your inbox.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                aria-label="Email address"
              />
              <Button type="submit" className="sm:w-auto">
                Subscribe
              </Button>
            </div>
            <p className="text-xs text-muted-foreground">
              We respect your privacy. Unsubscribe at any time.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
