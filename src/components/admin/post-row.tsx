"use client";

import { useTransition } from "react";
import Link from "next/link";
import { formatDateShort } from "@/lib/utils";
import { deletePost, togglePublish } from "@/actions/posts";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { toast } from "@/hooks/use-toast";
import { Eye, EyeOff, Pencil, Trash2 } from "lucide-react";
import type { Post } from "@/types";

interface PostRowProps {
  post: Pick<
    Post,
    "id" | "title" | "slug" | "category" | "published" | "createdAt" | "readingTime"
  >;
}

export function PostRow({ post }: PostRowProps) {
  const [isPending, startTransition] = useTransition();

  function handleToggle() {
    startTransition(async () => {
      const result = await togglePublish(post.id);
      if (result.success) {
        toast({
          title: post.published ? "Post unpublished" : "Post published",
        });
      } else {
        toast({ title: result.error, variant: "destructive" });
      }
    });
  }

  function handleDelete() {
    if (!confirm("Are you sure you want to delete this post?")) return;
    startTransition(async () => {
      const result = await deletePost(post.id);
      if (result.success) {
        toast({ title: "Post deleted" });
      } else {
        toast({ title: result.error, variant: "destructive" });
      }
    });
  }

  return (
    <div className="flex items-center gap-4 py-4 border-b border-[#262626] last:border-0">
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 mb-1">
          <Badge variant={post.published ? "default" : "secondary"}>
            {post.published ? "Published" : "Draft"}
          </Badge>
          <Badge variant="outline">{post.category}</Badge>
        </div>
        <p className="text-sm font-medium text-white truncate">{post.title}</p>
        <p className="text-xs text-[#737373] mt-0.5">
          {formatDateShort(post.createdAt)}
          {post.readingTime && ` · ${post.readingTime} min read`}
        </p>
      </div>

      <div className="flex items-center gap-1 flex-shrink-0">
        <Link href={`/blog/${post.slug}`} target="_blank">
          <Button variant="ghost" size="icon" title="View post">
            <Eye className="h-4 w-4" />
          </Button>
        </Link>
        <Link href={`/admin/edit/${post.id}`}>
          <Button variant="ghost" size="icon" title="Edit post">
            <Pencil className="h-4 w-4" />
          </Button>
        </Link>
        <Button
          variant="ghost"
          size="icon"
          onClick={handleToggle}
          disabled={isPending}
          title={post.published ? "Unpublish" : "Publish"}
        >
          {post.published ? (
            <EyeOff className="h-4 w-4" />
          ) : (
            <Eye className="h-4 w-4 text-green-400" />
          )}
        </Button>
        <Button
          variant="ghost"
          size="icon"
          onClick={handleDelete}
          disabled={isPending}
          className="text-red-400 hover:text-red-300 hover:bg-red-950/30"
          title="Delete post"
        >
          <Trash2 className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}
