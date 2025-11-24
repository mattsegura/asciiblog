import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import type { Tag } from "@/lib/types";

interface TagBadgeProps {
  tag: Tag;
  clickable?: boolean;
}

/**
 * Tag badge component with ASCII/technical styling
 */
export function TagBadge({ tag, clickable = true }: TagBadgeProps) {
  const badge = (
    <Badge
      variant="outline"
      className="transition-colors hover:bg-white/5 hover:border-white/40 border-white/20 text-white/80 font-mono text-xs"
    >
      #{tag.name}
    </Badge>
  );

  if (clickable) {
    return (
      <Link
        href={`/blog/tag/${tag.slug}`}
        className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40 rounded-sm inline-block"
      >
        {badge}
      </Link>
    );
  }

  return badge;
}
