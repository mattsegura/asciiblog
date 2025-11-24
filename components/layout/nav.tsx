"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import type { NavItem } from "@/lib/types";

const navItems: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Blog", href: "/blog" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
  { label: "Sign Up", href: "/signup" },
];

/**
 * Desktop navigation component with ASCII/technical styling
 */
export function Nav() {
  const pathname = usePathname();

  return (
    <nav className="hidden md:flex items-center space-x-1 font-mono" aria-label="Main navigation">
      {navItems.map((item) => {
        const isActive = pathname === item.href || pathname.startsWith(`${item.href}/`);
        
        return (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              "px-4 py-2 text-sm font-medium transition-colors tracking-wider border border-transparent",
              "hover:border-white/40 hover:text-white",
              "focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-white/40",
              isActive
                ? "border-white/40 text-white"
                : "text-white/60"
            )}
            aria-current={isActive ? "page" : undefined}
          >
            [ {item.label.toUpperCase()} ]
          </Link>
        );
      })}
    </nav>
  );
}
