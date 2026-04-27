import Link from "next/link";
import { Separator } from "@/components/ui/separator";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-[#262626]">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center gap-4 py-8 sm:flex-row sm:justify-between">
          <p className="text-sm text-[#737373]">
            © {new Date().getFullYear()} Community Blog. All rights reserved.
          </p>
          <nav className="flex items-center gap-4 text-sm text-[#737373]">
            <Link href="/blog" className="hover:text-white transition-colors">
              Blog
            </Link>
            <Separator orientation="vertical" className="h-4" />
            <Link href="/admin" className="hover:text-white transition-colors">
              Admin
            </Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
