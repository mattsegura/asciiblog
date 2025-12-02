"use client";

import Link from "next/link";
import { Nav } from "./nav";
import { MobileNav } from "./mobile-nav";
import { ThemeToggle } from "./theme-toggle";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

/**
 * Main header component with ASCII/cyberpunk aesthetic
 */
export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [currentTime, setCurrentTime] = useState<string>("");

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    // Set initial time
    setCurrentTime(new Date().toLocaleTimeString('en-US', { hour12: false }));

    // Update time every second
    const timer = setInterval(() => {
      setCurrentTime(new Date().toLocaleTimeString('en-US', { hour12: false }));
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-40 w-full border-b border-white/20 bg-black backdrop-blur supports-[backdrop-filter]:bg-black/95",
        "transition-all duration-200",
        isScrolled && "border-white/40"
      )}
    >
      {/* Technical Top Bar */}
      <div className="border-b border-white/10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex h-6 items-center justify-between text-xs text-white/40 font-mono">
            <div className="flex items-center gap-4">
              <span className="hidden md:inline">SYS.v2.0.1</span>
              <span className="flex items-center gap-1">
                <span className="w-1.5 h-1.5 bg-green-500 rounded-full pulse-dot"></span>
                <span className="hidden sm:inline">ONLINE</span>
              </span>
            </div>
            <div className="hidden lg:block tracking-widest" suppressHydrationWarning>
              {currentTime || "00:00:00"}
            </div>
            <div className="tracking-widest">
              LAT: 37.77° N
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link
            href="/"
            className="flex items-center space-x-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40 rounded-sm group"
          >
            <div className="flex items-center justify-center w-10 h-10 border border-white/40 text-white font-bold text-lg font-mono group-hover:border-white/60 transition-colors">
              <span className="tracking-widest">A</span>
            </div>
            <div className="hidden sm:flex flex-col">
              <span className="font-bold text-base font-mono tracking-widest">ASCII</span>
              <span className="text-xs text-white/60 font-mono tracking-wider">TERMINAL</span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <Nav />

          {/* Actions */}
          <div className="flex items-center space-x-2">
            <ThemeToggle />
            <MobileNav />
          </div>
        </div>
      </div>

      {/* Bottom Border Accent */}
      <div className="absolute bottom-0 left-0 w-full h-px">
        <div className="h-full w-1/3 bg-gradient-to-r from-transparent to-white/20"></div>
      </div>
    </header>
  );
}
