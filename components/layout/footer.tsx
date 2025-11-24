import Link from "next/link";
import { GitHubLogoIcon, TwitterLogoIcon, LinkedInLogoIcon } from "@radix-ui/react-icons";
import { Separator } from "@/components/ui/separator";

/**
 * Footer component with ASCII/technical styling and system status
 */
export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-white/20 bg-black">
      {/* Technical Top Bar */}
      <div className="border-b border-white/10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex h-8 items-center justify-between text-xs text-white/40 font-mono">
            <div className="flex items-center gap-4">
              <span className="flex items-center gap-1">
                <span className="w-1.5 h-1.5 bg-green-500 rounded-full pulse-dot"></span>
                <span>SYSTEM.OPERATIONAL</span>
              </span>
            </div>
            <div className="hidden md:flex items-center gap-2">
              <span>RENDERING</span>
              <span className="inline-flex gap-1">
                <span className="w-1 h-1 bg-white/40 rounded-full pulse-dot"></span>
                <span className="w-1 h-1 bg-white/40 rounded-full pulse-dot" style={{animationDelay: '0.2s'}}></span>
                <span className="w-1 h-1 bg-white/40 rounded-full pulse-dot" style={{animationDelay: '0.4s'}}></span>
              </span>
            </div>
            <div className="tracking-widest">
              v2.0.1
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand Section */}
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <div className="flex items-center justify-center w-10 h-10 border border-white/40 text-white font-bold text-lg font-mono">
                <span className="tracking-widest">A</span>
              </div>
              <div className="flex flex-col">
                <span className="font-bold text-base font-mono tracking-widest">ASCII</span>
                <span className="text-xs text-white/60 font-mono tracking-wider">TERMINAL</span>
              </div>
            </div>
            <p className="text-sm text-white/60 font-mono leading-relaxed">
              {'// A modern blog platform'}
              <br />
              {'// Built with Next.js'}
              <br />
              {'// TypeScript & Tailwind CSS'}
            </p>
          </div>

          {/* Navigation Links */}
          <div>
            <h3 className="font-semibold mb-4 font-mono tracking-widest text-sm">NAVIGATION</h3>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/"
                  className="text-sm text-white/60 hover:text-white transition-colors font-mono flex items-center gap-2 group"
                >
                  <span className="text-white/40 group-hover:text-white/60">&gt;</span>
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/blog"
                  className="text-sm text-white/60 hover:text-white transition-colors font-mono flex items-center gap-2 group"
                >
                  <span className="text-white/40 group-hover:text-white/60">&gt;</span>
                  Blog
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="text-sm text-white/60 hover:text-white transition-colors font-mono flex items-center gap-2 group"
                >
                  <span className="text-white/40 group-hover:text-white/60">&gt;</span>
                  About
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-sm text-white/60 hover:text-white transition-colors font-mono flex items-center gap-2 group"
                >
                  <span className="text-white/40 group-hover:text-white/60">&gt;</span>
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="font-semibold mb-4 font-mono tracking-widest text-sm">RESOURCES</h3>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/privacy"
                  className="text-sm text-white/60 hover:text-white transition-colors font-mono flex items-center gap-2 group"
                >
                  <span className="text-white/40 group-hover:text-white/60">&gt;</span>
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/terms"
                  className="text-sm text-white/60 hover:text-white transition-colors font-mono flex items-center gap-2 group"
                >
                  <span className="text-white/40 group-hover:text-white/60">&gt;</span>
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link
                  href="/rss"
                  className="text-sm text-white/60 hover:text-white transition-colors font-mono flex items-center gap-2 group"
                >
                  <span className="text-white/40 group-hover:text-white/60">&gt;</span>
                  RSS Feed
                </Link>
              </li>
            </ul>
          </div>

          {/* Social Links */}
          <div>
            <h3 className="font-semibold mb-4 font-mono tracking-widest text-sm">CONNECT</h3>
            <div className="flex space-x-4">
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/60 hover:text-white transition-colors border border-white/20 hover:border-white/40 p-2"
                aria-label="GitHub"
              >
                <GitHubLogoIcon className="h-5 w-5" />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/60 hover:text-white transition-colors border border-white/20 hover:border-white/40 p-2"
                aria-label="Twitter"
              >
                <TwitterLogoIcon className="h-5 w-5" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/60 hover:text-white transition-colors border border-white/20 hover:border-white/40 p-2"
                aria-label="LinkedIn"
              >
                <LinkedInLogoIcon className="h-5 w-5" />
              </a>
            </div>

            {/* System Status */}
            <div className="mt-6 space-y-2 text-xs text-white/40 font-mono">
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-green-500 rounded-full"></span>
                <span>UPTIME: 99.9%</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-blue-500 rounded-full"></span>
                <span>LATENCY: 45ms</span>
              </div>
            </div>
          </div>
        </div>

        <div className="my-8 h-px bg-white/20"></div>

        {/* Copyright */}
        <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <div className="flex flex-col md:flex-row items-center gap-4 text-xs text-white/40 font-mono">
            <p>
              © {currentYear} ASCII TERMINAL BLOG
            </p>
            <span className="hidden md:inline">|</span>
            <p>
              ALL RIGHTS RESERVED
            </p>
          </div>
          <div className="flex items-center gap-2 text-xs text-white/40 font-mono">
            <span>BUILT WITH</span>
            <span className="text-red-500">♥</span>
            <span>USING NEXT.JS</span>
          </div>
        </div>

        {/* Decorative Bottom Line */}
        <div className="mt-8 flex items-center justify-center gap-2">
          <div className="h-px w-12 bg-white/20"></div>
          <div className="flex gap-1">
            <span className="w-1 h-1 bg-white/40 rounded-full"></span>
            <span className="w-1 h-1 bg-white/40 rounded-full"></span>
            <span className="w-1 h-1 bg-white/40 rounded-full"></span>
          </div>
          <div className="h-px w-12 bg-white/20"></div>
        </div>
      </div>
    </footer>
  );
}
