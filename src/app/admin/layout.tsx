import Link from "next/link";
import { UserButton } from "@clerk/nextjs";
import { PenLine, LayoutDashboard, Settings } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen">
      {/* Sidebar */}
      <aside className="hidden md:flex w-56 flex-col fixed inset-y-0 border-r border-[#262626] bg-[#0a0a0a]">
        <div className="flex h-14 items-center px-4 border-b border-[#262626]">
          <Link
            href="/"
            className="font-semibold text-white hover:text-white/80 transition-colors text-sm"
          >
            Community Blog
          </Link>
        </div>

        <nav className="flex-1 px-3 py-4 space-y-1">
          <Link
            href="/admin"
            className="flex items-center gap-2.5 rounded-md px-3 py-2 text-sm text-[#737373] hover:bg-[#1a1a1a] hover:text-white transition-colors"
          >
            <LayoutDashboard className="h-4 w-4" />
            Dashboard
          </Link>
          <Link
            href="/admin/new"
            className="flex items-center gap-2.5 rounded-md px-3 py-2 text-sm text-[#737373] hover:bg-[#1a1a1a] hover:text-white transition-colors"
          >
            <PenLine className="h-4 w-4" />
            New Post
          </Link>
        </nav>

        <div className="px-4 py-4 border-t border-[#262626] space-y-3">
          <Link href="/" className="block">
            <Button variant="ghost" size="sm" className="w-full justify-start gap-2 text-[#737373]">
              <Settings className="h-4 w-4" />
              View Site
            </Button>
          </Link>
          <div className="flex items-center gap-2 px-1">
            <UserButton
              appearance={{
                elements: { avatarBox: "h-7 w-7" },
              }}
            />
            <span className="text-xs text-[#737373]">Account</span>
          </div>
        </div>
      </aside>

      {/* Mobile Header */}
      <div className="md:hidden fixed top-0 left-0 right-0 z-10 flex h-14 items-center justify-between px-4 border-b border-[#262626] bg-[#0a0a0a]">
        <Link href="/" className="font-semibold text-white text-sm">
          Community Blog
        </Link>
        <div className="flex items-center gap-3">
          <Link href="/admin/new">
            <Button size="sm" className="gap-1.5">
              <PenLine className="h-3.5 w-3.5" />
              Write
            </Button>
          </Link>
          <UserButton appearance={{ elements: { avatarBox: "h-7 w-7" } }} />
        </div>
      </div>

      {/* Main Content */}
      <main className="flex-1 md:pl-56">
        <div className="md:hidden h-14" />
        {children}
      </main>
    </div>
  );
}
