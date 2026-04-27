import type { Metadata } from "next";
import { prisma } from "@/lib/prisma";
import { PostCard } from "@/components/blog/post-card";

export const revalidate = 60; // ISR: revalidate every 60 seconds

export const metadata: Metadata = {
  title: "Blog",
  description: "Read the latest posts from our community.",
};

async function getPosts() {
  return prisma.post.findMany({
    where: { published: true },
    select: {
      id: true,
      title: true,
      slug: true,
      excerpt: true,
      coverImage: true,
      category: true,
      authorName: true,
      authorImage: true,
      readingTime: true,
      createdAt: true,
      published: true,
    },
    orderBy: { createdAt: "desc" },
  });
}

export default async function BlogPage() {
  const posts = await getPosts();

  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-12">
      {/* Header */}
      <div className="mb-12">
        <h1 className="text-3xl font-bold text-white mb-2">Blog</h1>
        <p className="text-[#737373]">
          {posts.length} {posts.length === 1 ? "post" : "posts"} published
        </p>
      </div>

      {/* Post List */}
      {posts.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-24 gap-3">
          <p className="text-[#737373] text-lg">No posts yet.</p>
          <p className="text-sm text-[#525252]">
            Be the first to write something!
          </p>
        </div>
      ) : (
        <div>
          {posts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      )}
    </div>
  );
}
