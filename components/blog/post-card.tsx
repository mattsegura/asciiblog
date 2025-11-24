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
 * Blog post card component with ASCII/technical styling
 */
export function PostCard({ post, featured = false }: PostCardProps) {
  const formattedDate = new Date(post.publishedAt).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <Card className="group overflow-hidden transition-all hover:border-white/60 h-full flex flex-col bg-black border-white/20">
      <Link href={`/blog/${post.slug}`} className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40">
        {/* Cover Image */}
        <div className={`relative overflow-hidden bg-white/5 border-b border-white/20 ${featured ? "h-80" : "h-48"}`}>
          <Image
            src={post.coverImage}
            alt={post.title}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-105 opacity-80"
            sizes={featured ? "(max-width: 768px) 100vw, 50vw" : "(max-width: 768px) 100vw, 33vw"}
          />
          {/* Image Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
          
          {/* Corner Accents on Image */}
          <div className="absolute top-2 left-2 w-4 h-4 border-l border-t border-white/40"></div>
          <div className="absolute top-2 right-2 w-4 h-4 border-r border-t border-white/40"></div>
          <div className="absolute bottom-2 left-2 w-4 h-4 border-l border-b border-white/40"></div>
          <div className="absolute bottom-2 right-2 w-4 h-4 border-r border-b border-white/40"></div>
        </div>
      </Link>

      <CardHeader className="space-y-3">
        {/* Category */}
        <CategoryBadge category={post.category} />

        {/* Title */}
        <Link href={`/blog/${post.slug}`}>
          <h3 className={`font-bold leading-tight transition-colors group-hover:text-white font-mono tracking-wide ${featured ? "text-2xl" : "text-xl"}`}>
            {post.title}
          </h3>
        </Link>

        {/* Excerpt */}
        <p className="text-white/60 line-clamp-2 text-sm font-mono leading-relaxed">
          {'// '}{post.excerpt}
        </p>
      </CardHeader>

      <CardContent className="flex-1">
        {/* Tags */}
        <div className="flex flex-wrap gap-2">
          {post.tags.slice(0, 3).map((tag) => (
            <TagBadge key={tag.id} tag={tag} />
          ))}
          {post.tags.length > 3 && (
            <span className="text-xs text-white/40 self-center font-mono">
              +{post.tags.length - 3}
            </span>
          )}
        </div>
      </CardContent>

      <CardFooter className="flex items-center justify-between border-t border-white/20 pt-4">
        {/* Author */}
        <Link
          href={`/author/${post.author.id}`}
          className="flex items-center space-x-2 group/author focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40 rounded-sm"
        >
          <Avatar className="h-8 w-8 border border-white/20">
            <AvatarImage src={post.author.avatar} alt={post.author.name} />
            <AvatarFallback className="bg-white/10 text-white font-mono text-xs">
              {post.author.name.charAt(0)}
            </AvatarFallback>
          </Avatar>
          <span className="text-sm font-medium group-hover/author:text-white transition-colors font-mono text-white/80">
            {post.author.name}
          </span>
        </Link>

        {/* Metadata */}
        <div className="flex items-center space-x-3 text-xs text-white/40 font-mono">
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
            <span>{post.readingTime}min</span>
          </div>
        </div>
      </CardFooter>

      {/* Bottom Corner Accent */}
      <div className="absolute bottom-0 right-0 w-8 h-8 border-r border-b border-white/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
    </Card>
  );
}
