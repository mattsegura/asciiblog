import { PostCard } from "./post-card";
import type { BlogPost } from "@/lib/types";

interface PostGridProps {
  posts: BlogPost[];
  featured?: boolean;
}

/**
 * Responsive grid layout for blog posts
 * Adapts from 1 column on mobile to 3 columns on desktop
 */
export function PostGrid({ posts, featured = false }: PostGridProps) {
  if (posts.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-muted-foreground">No posts found.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {posts.map((post) => (
        <PostCard key={post.id} post={post} featured={featured} />
      ))}
    </div>
  );
}
