import Link from "next/link";
import { Button } from "@/components/ui/button";
import { PostGrid } from "@/components/blog/post-grid";
import { PostCard } from "@/components/blog/post-card";
import { ArrowRightIcon } from "@radix-ui/react-icons";
import { getFeaturedPosts, getRecentPosts } from "@/lib/mock-data";

/**
 * Home page with ASCII/cyberpunk aesthetic
 */
export default function HomePage() {
  const featuredPosts = getFeaturedPosts();
  const recentPosts = getRecentPosts(6);

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative py-20 md:py-32 grid-pattern">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          {/* Technical Header */}
          <div className="flex justify-between items-center mb-12 text-xs text-white/40 font-mono tracking-widest">
            <div>SYSTEM.INIT</div>
            <div className="hidden md:block">LAT: 37.7749° N / LONG: 122.4194° W</div>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 bg-green-500 rounded-full pulse-dot"></span>
              <span>ONLINE</span>
            </div>
          </div>

          <div className="max-w-4xl mx-auto">
            {/* Corner Frame Container */}
            <div className="corner-frame p-8 md:p-12">
              <div className="space-y-8 text-center">
                {/* System Label */}
                <div className="text-xs text-white/60 tracking-widest font-mono">
                  [ BLOG.SYSTEM.v2.0.1 ]
                </div>

                {/* Main Title */}
                <h1 className="text-4xl md:text-7xl font-bold tracking-tight font-mono">
                  <div className="text-white/40 text-sm md:text-base mb-4 tracking-widest">
                    ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
                  </div>
                  <span className="block mb-2">ASCII</span>
                  <span className="block text-white/80">TERMINAL</span>
                  <span className="block text-white/60">BLOG</span>
                  <div className="text-white/40 text-sm md:text-base mt-4 tracking-widest">
                    ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
                  </div>
                </h1>

                {/* Description */}
                <div className="max-w-2xl mx-auto space-y-4">
                  <p className="text-sm md:text-base text-white/80 font-mono tracking-wide">
                    &gt; DISCOVER INSIGHTS ON MODERN WEB DEVELOPMENT
                  </p>
                  <p className="text-xs md:text-sm text-white/60 font-mono">
                    {'// JavaScript, Design, Architecture, and More'}
                  </p>
                </div>

                {/* CTA Buttons */}
                <div className="flex flex-col sm:flex-row gap-4 justify-center pt-8">
                  <Button 
                    asChild 
                    size="lg" 
                    className="font-mono tracking-widest border border-white/40 bg-white text-black hover:bg-white/90"
                  >
                    <Link href="/blog">
                      [ EXPLORE ARTICLES ]
                      <ArrowRightIcon className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                  <Button 
                    asChild 
                    variant="outline" 
                    size="lg"
                    className="font-mono tracking-widest border-white/40 text-white hover:bg-white/10"
                  >
                    <Link href="/about">[ LEARN MORE ]</Link>
                  </Button>
                </div>

                {/* System Info */}
                <div className="pt-8 text-xs text-white/40 font-mono space-y-1">
                  <div>STATUS: OPERATIONAL</div>
                  <div className="flex items-center justify-center gap-2">
                    <span>RENDERING</span>
                    <span className="inline-flex gap-1">
                      <span className="w-1 h-1 bg-white/40 rounded-full pulse-dot"></span>
                      <span className="w-1 h-1 bg-white/40 rounded-full pulse-dot" style={{animationDelay: '0.2s'}}></span>
                      <span className="w-1 h-1 bg-white/40 rounded-full pulse-dot" style={{animationDelay: '0.4s'}}></span>
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Decorative Lines */}
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/20 to-transparent"></div>
        <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/20 to-transparent"></div>
      </section>

      {/* Featured Posts Section */}
      <section className="py-16 md:py-24 border-t border-white/20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section Header */}
          <div className="mb-12">
            <div className="flex items-center gap-4 mb-4">
              <div className="text-xs text-white/40 font-mono tracking-widest">
                [ 01 ]
              </div>
              <div className="flex-1 h-px bg-white/20"></div>
            </div>
            <div className="flex items-start justify-between">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold tracking-tight font-mono mb-2">
                  FEATURED_POSTS
                </h2>
                <p className="text-white/60 font-mono text-sm tracking-wide">
                  {'// Hand-picked articles you shouldn\'t miss'}
                </p>
              </div>
            </div>
          </div>

          <PostGrid posts={featuredPosts} featured />
        </div>
      </section>

      {/* Recent Posts Section */}
      <section className="py-16 md:py-24 border-t border-white/20 dithered-bg">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section Header */}
          <div className="mb-12">
            <div className="flex items-center gap-4 mb-4">
              <div className="text-xs text-white/40 font-mono tracking-widest">
                [ 02 ]
              </div>
              <div className="flex-1 h-px bg-white/20"></div>
            </div>
            <div className="flex flex-col md:flex-row items-start justify-between gap-4">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold tracking-tight font-mono mb-2">
                  RECENT_POSTS
                </h2>
                <p className="text-white/60 font-mono text-sm tracking-wide">
                  {'// Latest articles from the terminal'}
                </p>
              </div>
              <Button 
                asChild 
                variant="ghost"
                className="font-mono tracking-widest text-white/80 hover:text-white border border-white/20 hover:bg-white/5"
              >
                <Link href="/blog">
                  [ VIEW ALL ]
                  <ArrowRightIcon className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>

          <PostGrid posts={recentPosts} />
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-16 md:py-24 border-t border-white/20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto">
            {/* Section Header */}
            <div className="mb-8">
              <div className="flex items-center gap-4 mb-4">
                <div className="text-xs text-white/40 font-mono tracking-widest">
                  [ 03 ]
                </div>
                <div className="flex-1 h-px bg-white/20"></div>
              </div>
            </div>

            <div className="tech-border p-8 md:p-12 space-y-6">
              <div className="text-center space-y-4">
                <h2 className="text-2xl md:text-3xl font-bold tracking-tight font-mono">
                  STAY_UPDATED
                </h2>
                <p className="text-white/60 font-mono text-sm">
                  &gt; Subscribe to our newsletter and get the latest articles
                  <br className="hidden md:block" />
                  delivered to your inbox.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto pt-4">
                <input
                  type="email"
                  placeholder="ENTER_EMAIL_ADDRESS"
                  className="flex h-12 w-full border border-white/40 bg-black px-4 py-2 text-sm font-mono tracking-wide text-white placeholder:text-white/40 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-white/60 disabled:cursor-not-allowed disabled:opacity-50"
                  aria-label="Email address"
                />
                <Button 
                  type="submit" 
                  className="sm:w-auto font-mono tracking-widest border border-white/40 bg-white text-black hover:bg-white/90 h-12 px-8"
                >
                  [ SUBSCRIBE ]
                </Button>
              </div>

              <div className="text-center">
                <p className="text-xs text-white/40 font-mono">
                  {'// We respect your privacy. Unsubscribe at any time.'}
                </p>
              </div>

              {/* Decorative Dots */}
              <div className="flex justify-center gap-2 pt-4">
                <span className="w-1 h-1 bg-white/40 rounded-full"></span>
                <span className="w-1 h-1 bg-white/40 rounded-full"></span>
                <span className="w-1 h-1 bg-white/40 rounded-full"></span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
