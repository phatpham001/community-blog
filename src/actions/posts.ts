"use server";

import { auth, currentUser } from "@clerk/nextjs/server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import {
  createPostSchema,
  updatePostSchema,
  type CreatePostInput,
  type UpdatePostInput,
} from "@/lib/validations";
import { estimateReadingTime, generateSlug } from "@/lib/utils";

export type ActionResult =
  | { success: true; data?: unknown }
  | { success: false; error: string };

// ─── Create Post ─────────────────────────────────────────────────────────────

export async function createPost(input: CreatePostInput): Promise<ActionResult> {
  const { userId } = await auth();
  if (!userId) return { success: false, error: "Unauthorized" };

  const user = await currentUser();

  const parsed = createPostSchema.safeParse(input);
  if (!parsed.success) {
    return { success: false, error: parsed.error.issues[0]?.message ?? "Invalid input" };
  }

  const { title, slug, excerpt, content, category, coverImage, published } =
    parsed.data;

  // Check unique slug
  const existing = await prisma.post.findUnique({ where: { slug } });
  if (existing) {
    return { success: false, error: "A post with this slug already exists." };
  }

  const readingTime = estimateReadingTime(content);

  const post = await prisma.post.create({
    data: {
      title,
      slug,
      excerpt: excerpt ?? null,
      content,
      category,
      coverImage: coverImage || null,
      published,
      authorId: userId,
      authorName: user?.fullName ?? user?.username ?? "Anonymous",
      authorImage: user?.imageUrl ?? null,
      readingTime,
    },
  });

  revalidatePath("/blog");
  revalidatePath("/admin");

  if (published) {
    redirect(`/blog/${post.slug}`);
  }

  return { success: true, data: { id: post.id, slug: post.slug } };
}

// ─── Update Post ─────────────────────────────────────────────────────────────

export async function updatePost(input: UpdatePostInput): Promise<ActionResult> {
  const { userId } = await auth();
  if (!userId) return { success: false, error: "Unauthorized" };

  const parsed = updatePostSchema.safeParse(input);
  if (!parsed.success) {
    return { success: false, error: parsed.error.issues[0]?.message ?? "Invalid input" };
  }

  const { id, content, ...rest } = parsed.data;

  const post = await prisma.post.findUnique({ where: { id } });
  if (!post) return { success: false, error: "Post not found." };
  if (post.authorId !== userId) return { success: false, error: "Forbidden." };

  const readingTime = content
    ? estimateReadingTime(content)
    : post.readingTime ?? undefined;

  await prisma.post.update({
    where: { id },
    data: {
      ...rest,
      ...(content && { content }),
      ...(readingTime !== undefined && { readingTime }),
    },
  });

  revalidatePath("/blog");
  revalidatePath(`/blog/${post.slug}`);
  revalidatePath("/admin");

  return { success: true };
}

// ─── Delete Post ─────────────────────────────────────────────────────────────

export async function deletePost(id: string): Promise<ActionResult> {
  const { userId } = await auth();
  if (!userId) return { success: false, error: "Unauthorized" };

  const post = await prisma.post.findUnique({ where: { id } });
  if (!post) return { success: false, error: "Post not found." };
  if (post.authorId !== userId) return { success: false, error: "Forbidden." };

  await prisma.post.delete({ where: { id } });

  revalidatePath("/blog");
  revalidatePath("/admin");

  return { success: true };
}

// ─── Toggle Publish ───────────────────────────────────────────────────────────

export async function togglePublish(id: string): Promise<ActionResult> {
  const { userId } = await auth();
  if (!userId) return { success: false, error: "Unauthorized" };

  const post = await prisma.post.findUnique({ where: { id } });
  if (!post) return { success: false, error: "Post not found." };
  if (post.authorId !== userId) return { success: false, error: "Forbidden." };

  await prisma.post.update({
    where: { id },
    data: { published: !post.published },
  });

  revalidatePath("/blog");
  revalidatePath(`/blog/${post.slug}`);
  revalidatePath("/admin");

  return { success: true };
}

// ─── Generate Slug ────────────────────────────────────────────────────────────

export async function generateUniqueSlug(title: string): Promise<string> {
  let slug = generateSlug(title);
  let counter = 0;

  while (true) {
    const candidate = counter === 0 ? slug : `${slug}-${counter}`;
    const existing = await prisma.post.findUnique({
      where: { slug: candidate },
    });
    if (!existing) return candidate;
    counter++;
  }
}
