import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import type { Category } from "@/lib/types";

interface CategoryBadgeProps {
  category: Category;
  clickable?: boolean;
}

/**
 * Category badge component with ASCII/technical styling
 */
export function CategoryBadge({ category, clickable = true }: CategoryBadgeProps) {
  const badge = (
    <Badge
      variant="outline"
      className="transition-colors hover:bg-white/10 hover:border-white/60 border-white/40 text-white font-mono text-xs tracking-widest"
    >
      [ {category.name.toUpperCase()} ]
    </Badge>
  );

  if (clickable) {
    return (
      <Link
        href={`/blog/category/${category.slug}`}
        className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40 rounded-sm inline-block"
      >
        {badge}
      </Link>
    );
  }

  return badge;
}
