import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import type { Tag } from "@/lib/types";

interface TagBadgeProps {
  tag: Tag;
  clickable?: boolean;
}

/**
 * Tag badge component with hover effects
 * Can be rendered as a link or static badge
 */
export function TagBadge({ tag, clickable = true }: TagBadgeProps) {
  const badge = (
    <Badge
      variant="outline"
      className="transition-colors hover:bg-accent hover:text-accent-foreground"
    >
      #{tag.name}
    </Badge>
  );

  if (clickable) {
    return (
      <Link
        href={`/blog/tag/${tag.slug}`}
        className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-md"
      >
        {badge}
      </Link>
    );
  }

  return badge;
}
