import type { Metadata } from "next";
import Link from "next/link";
import { currentUser } from "@clerk/nextjs/server";
import { PenLine, FileText, CheckCircle, Clock } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { Button } from "@/components/ui/button";
import { PostRow } from "@/components/admin/post-row";

export const metadata: Metadata = { title: "Admin Dashboard" };
export const dynamic = "force-dynamic";

async function getUserPosts(authorId: string) {
  return prisma.post.findMany({
    where: { authorId },
    select: {
      id: true,
      title: true,
      slug: true,
      category: true,
      published: true,
      createdAt: true,
      readingTime: true,
    },
    orderBy: { createdAt: "desc" },
  });
}

export default async function AdminPage() {
  const user = await currentUser();
  if (!user) return null;

  const posts = await getUserPosts(user.id);
  const published = posts.filter((p) => p.published).length;
  const drafts = posts.length - published;

  return (
    <div className="px-4 sm:px-6 lg:px-8 py-8 max-w-4xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-white">Dashboard</h1>
          <p className="text-sm text-[#737373] mt-1">
            Welcome back, {user.firstName ?? user.username}
          </p>
        </div>
        <Link href="/admin/new">
          <Button className="gap-2">
            <PenLine className="h-4 w-4" />
            New Post
          </Button>
        </Link>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
        <div className="rounded-xl border border-[#262626] bg-[#111111] p-5 flex items-start gap-4">
          <div className="rounded-lg bg-[#1a1a1a] p-2.5">
            <FileText className="h-5 w-5 text-white" />
          </div>
          <div>
            <p className="text-2xl font-bold text-white">{posts.length}</p>
            <p className="text-sm text-[#737373]">Total Posts</p>
          </div>
        </div>
        <div className="rounded-xl border border-[#262626] bg-[#111111] p-5 flex items-start gap-4">
          <div className="rounded-lg bg-[#1a1a1a] p-2.5">
            <CheckCircle className="h-5 w-5 text-green-400" />
          </div>
          <div>
            <p className="text-2xl font-bold text-white">{published}</p>
            <p className="text-sm text-[#737373]">Published</p>
          </div>
        </div>
        <div className="rounded-xl border border-[#262626] bg-[#111111] p-5 flex items-start gap-4">
          <div className="rounded-lg bg-[#1a1a1a] p-2.5">
            <Clock className="h-5 w-5 text-yellow-400" />
          </div>
          <div>
            <p className="text-2xl font-bold text-white">{drafts}</p>
            <p className="text-sm text-[#737373]">Drafts</p>
          </div>
        </div>
      </div>

      {/* Posts Table */}
      <div className="rounded-xl border border-[#262626] bg-[#111111] p-6">
        <h2 className="text-lg font-semibold text-white mb-4">Your Posts</h2>

        {posts.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-12 gap-3">
            <p className="text-[#737373]">No posts yet.</p>
            <Link href="/admin/new">
              <Button variant="outline" size="sm" className="gap-2">
                <PenLine className="h-4 w-4" />
                Write your first post
              </Button>
            </Link>
          </div>
        ) : (
          <div>
            {posts.map((post) => (
              <PostRow key={post.id} post={post} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
