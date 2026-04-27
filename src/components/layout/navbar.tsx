"use client";

import Link from "next/link";
import { useAuth, SignInButton, UserButton } from "@clerk/nextjs";
import { PenLine } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Navbar() {
  const { isSignedIn } = useAuth();

  return (
    <header className="sticky top-0 z-50 w-full border-b border-[#262626] bg-[#0a0a0a]/80 backdrop-blur-sm">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-14 items-center justify-between">
          {/* Logo */}
          <Link
            href="/"
            className="font-semibold text-white hover:text-white/80 transition-colors"
          >
            Community Blog
          </Link>

          {/* Navigation */}
          <nav className="flex items-center gap-6">
            <Link
              href="/blog"
              className="text-sm text-[#737373] hover:text-white transition-colors"
            >
              Blog
            </Link>

            {isSignedIn ? (
              <>
                <Link
                  href="/admin"
                  className="text-sm text-[#737373] hover:text-white transition-colors"
                >
                  Dashboard
                </Link>
                <Link href="/admin/new">
                  <Button size="sm" className="gap-1.5">
                    <PenLine className="h-3.5 w-3.5" />
                    Write
                  </Button>
                </Link>
                <UserButton
                  appearance={{
                    elements: {
                      avatarBox: "h-8 w-8",
                    },
                  }}
                />
              </>
            ) : (
              <SignInButton mode="modal">
                <Button variant="outline" size="sm">
                  Sign in
                </Button>
              </SignInButton>
            )}
          </nav>
        </div>
      </div>
    </header>
  );
}
