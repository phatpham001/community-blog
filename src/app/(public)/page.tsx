import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function HomePage() {
  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
      {/* Hero */}
      <section className="flex flex-col items-center justify-center py-24 text-center gap-6">
        <div className="inline-flex items-center rounded-full border border-[#262626] bg-[#111111] px-3 py-1 text-xs text-[#737373]">
          Community Blog · Built with Next.js
        </div>

        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white tracking-tight max-w-2xl leading-tight">
          Ideas worth{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-white/50">
            sharing
          </span>
        </h1>

        <p className="text-lg text-[#737373] max-w-xl leading-relaxed">
          A minimalist community blog for developers, designers and thinkers.
          Read insightful posts or share your own knowledge.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3 mt-2">
          <Link href="/blog">
            <Button size="lg">Browse Posts</Button>
          </Link>
          <Link href="/admin/new">
            <Button variant="outline" size="lg">
              Start Writing
            </Button>
          </Link>
        </div>
      </section>

      {/* Features */}
      <section className="grid grid-cols-1 sm:grid-cols-3 gap-4 pb-24">
        {[
          {
            title: "Minimal Design",
            description:
              "Dark-first aesthetic focused on content and readability.",
          },
          {
            title: "Fast & SEO-ready",
            description:
              "Static generation with ISR ensures instant page loads.",
          },
          {
            title: "Rich Editor",
            description:
              "Write with TipTap WYSIWYG editor supporting images and code.",
          },
        ].map((feature) => (
          <div
            key={feature.title}
            className="rounded-xl border border-[#262626] bg-[#111111] p-6"
          >
            <h3 className="font-semibold text-white mb-2">{feature.title}</h3>
            <p className="text-sm text-[#737373] leading-relaxed">
              {feature.description}
            </p>
          </div>
        ))}
      </section>
    </div>
  );
}
