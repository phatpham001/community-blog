import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { auth } from "@clerk/nextjs/server";
import { prisma } from "@/lib/prisma";
import { EditPostForm } from "@/components/admin/edit-post-form";

export const metadata: Metadata = { title: "Edit Post" };

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function EditPostPage({ params }: PageProps) {
  const { userId } = await auth();
  const { id } = await params;

  const post = await prisma.post.findUnique({ where: { id } });

  if (!post || post.authorId !== userId) notFound();

  return <EditPostForm post={post} />;
}
