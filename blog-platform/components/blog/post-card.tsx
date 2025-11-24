import Link from "next/link";
import Image from "next/image";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { CategoryBadge } from "./category-badge";
import { TagBadge } from "./tag-badge";
import type { BlogPost } from "@/lib/types";
import { CalendarIcon, ClockIcon } from "@radix-ui/react-icons";

interface PostCardProps {
  post: BlogPost;
  featured?: boolean;
}

/**
 * Blog post card component with image, metadata, and hover effects
 * Supports featured post variant with larger layout
 */
export function PostCard({ post, featured = false }: PostCardProps) {
  const formattedDate = new Date(post.publishedAt).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <Card className="group overflow-hidden transition-all hover:shadow-lg h-full flex flex-col">
      <Link href={`/blog/${post.slug}`} className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
        {/* Cover Image */}
        <div className={`relative overflow-hidden bg-muted ${featured ? "h-80" : "h-48"}`}>
          <Image
            src={post.coverImage}
            alt={post.title}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-105"
            sizes={featured ? "(max-width: 768px) 100vw, 50vw" : "(max-width: 768px) 100vw, 33vw"}
          />
        </div>
      </Link>

      <CardHeader className="space-y-2">
        {/* Category */}
        <CategoryBadge category={post.category} />

        {/* Title */}
        <Link href={`/blog/${post.slug}`}>
          <h3 className={`font-bold leading-tight transition-colors group-hover:text-primary ${featured ? "text-2xl" : "text-xl"}`}>
            {post.title}
          </h3>
        </Link>

        {/* Excerpt */}
        <p className="text-muted-foreground line-clamp-2 text-sm">
          {post.excerpt}
        </p>
      </CardHeader>

      <CardContent className="flex-1">
        {/* Tags */}
        <div className="flex flex-wrap gap-2">
          {post.tags.slice(0, 3).map((tag) => (
            <TagBadge key={tag.id} tag={tag} />
          ))}
          {post.tags.length > 3 && (
            <span className="text-xs text-muted-foreground self-center">
              +{post.tags.length - 3} more
            </span>
          )}
        </div>
      </CardContent>

      <CardFooter className="flex items-center justify-between border-t pt-4">
        {/* Author */}
        <Link
          href={`/author/${post.author.id}`}
          className="flex items-center space-x-2 group/author focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-md"
        >
          <Avatar className="h-8 w-8">
            <AvatarImage src={post.author.avatar} alt={post.author.name} />
            <AvatarFallback>{post.author.name.charAt(0)}</AvatarFallback>
          </Avatar>
          <span className="text-sm font-medium group-hover/author:text-primary transition-colors">
            {post.author.name}
          </span>
        </Link>

        {/* Metadata */}
        <div className="flex items-center space-x-3 text-xs text-muted-foreground">
          <div className="flex items-center space-x-1" title={formattedDate}>
            <CalendarIcon className="h-3 w-3" />
            <time dateTime={post.publishedAt}>
              {new Date(post.publishedAt).toLocaleDateString("en-US", {
                month: "short",
                day: "numeric",
              })}
            </time>
          </div>
          <div className="flex items-center space-x-1">
            <ClockIcon className="h-3 w-3" />
            <span>{post.readingTime} min read</span>
          </div>
        </div>
      </CardFooter>
    </Card>
  );
}
