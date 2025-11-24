import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import type { Category } from "@/lib/types";

interface CategoryBadgeProps {
  category: Category;
  clickable?: boolean;
}

/**
 * Category badge component with custom color support
 * Can be rendered as a link or static badge
 */
export function CategoryBadge({ category, clickable = true }: CategoryBadgeProps) {
  const badge = (
    <Badge
      variant="secondary"
      className="transition-colors hover:bg-secondary/80"
      style={{
        backgroundColor: clickable ? category.color : undefined,
        color: clickable ? "#fff" : undefined,
      }}
    >
      {category.name}
    </Badge>
  );

  if (clickable) {
    return (
      <Link
        href={`/blog/category/${category.slug}`}
        className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-md"
      >
        {badge}
      </Link>
    );
  }

  return badge;
}
