import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About - ASCII Blog",
  description: "Learn more about ASCII Blog and our mission.",
};

export default function AboutPage() {
  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="max-w-3xl mx-auto space-y-8">
        <h1 className="text-4xl font-bold tracking-tight">About ASCII Blog</h1>
        
        <div className="prose prose-slate dark:prose-invert max-w-none">
          <p className="text-xl text-muted-foreground">
            Welcome to ASCII Blog, your go-to resource for modern web development insights.
          </p>

          <h2>Our Mission</h2>
          <p>
            We're dedicated to sharing knowledge about web development, JavaScript, design,
            and emerging technologies. Our goal is to help developers of all skill levels
            grow and stay up-to-date with the latest trends and best practices.
          </p>

          <h2>What We Cover</h2>
          <ul>
            <li>Modern web development with React, Next.js, and TypeScript</li>
            <li>UI/UX design principles and best practices</li>
            <li>Performance optimization techniques</li>
            <li>DevOps and deployment strategies</li>
            <li>Career advice for developers</li>
          </ul>

          <h2>Get Involved</h2>
          <p>
            We're always looking for contributors! If you're interested in writing for
            ASCII Blog, please reach out through our contact page.
          </p>
        </div>
      </div>
    </div>
  );
}
