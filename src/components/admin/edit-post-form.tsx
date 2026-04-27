"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { createPostSchema, type CreatePostInput } from "@/lib/validations";
import { updatePost } from "@/actions/posts";
import { CATEGORIES } from "@/types";
import { TipTapEditor } from "@/components/admin/tiptap-editor";
import { ImageUpload } from "@/components/admin/image-upload";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { toast } from "@/hooks/use-toast";
import { Loader2, Save, Globe } from "lucide-react";
import type { Post } from "@/types";

interface EditPostFormProps {
  post: Post;
}

export function EditPostForm({ post }: EditPostFormProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [content, setContent] = useState(post.content);
  const [coverImage, setCoverImage] = useState(post.coverImage ?? "");
  const [category, setCategory] = useState(post.category);

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } = useForm<CreatePostInput>({ resolver: zodResolver(createPostSchema) as any,
    defaultValues: {
      title: post.title,
      slug: post.slug,
      excerpt: post.excerpt ?? "",
      content: post.content,
      category: post.category,
      coverImage: post.coverImage ?? "",
      published: post.published,
    },
  });

  function onSubmit(published: boolean) {
    handleSubmit((data) => {
      startTransition(async () => {
        const result = await updatePost({
          id: post.id,
          ...(data as CreatePostInput),
          content,
          coverImage,
          category,
          published,
        });

        if (result.success) {
          toast({
            title: published ? "Post published!" : "Changes saved!",
          });
          router.push("/admin");
        } else {
          toast({ title: result.error, variant: "destructive" });
        }
      });
    })();
  }

  return (
    <div className="px-4 sm:px-6 lg:px-8 py-8 max-w-4xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-2xl font-bold text-white">Edit Post</h1>
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            onClick={() => onSubmit(false)}
            disabled={isPending}
            className="gap-2"
          >
            {isPending ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Save className="h-4 w-4" />
            )}
            Save
          </Button>
          <Button onClick={() => onSubmit(true)} disabled={isPending} className="gap-2">
            {isPending ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Globe className="h-4 w-4" />
            )}
            Publish
          </Button>
        </div>
      </div>

      <div className="space-y-6">
        <div className="space-y-2">
          <Label htmlFor="title">Title *</Label>
          <Input
            id="title"
            className="text-lg h-12"
            {...register("title")}
          />
          {errors.title && (
            <p className="text-xs text-red-400">{errors.title.message}</p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="slug">Slug *</Label>
          <div className="flex items-center gap-2">
            <span className="text-sm text-[#737373] select-none">/blog/</span>
            <Input id="slug" {...register("slug")} />
          </div>
          {errors.slug && (
            <p className="text-xs text-red-400">{errors.slug.message}</p>
          )}
        </div>

        <div className="space-y-2">
          <Label>Category *</Label>
          <Select
            value={category}
            onValueChange={(v) => {
              setCategory(v);
              setValue("category", v);
            }}
          >
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {CATEGORIES.map((cat) => (
                <SelectItem key={cat} value={cat}>
                  {cat}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="excerpt">Excerpt</Label>
          <Textarea
            id="excerpt"
            className="resize-none"
            rows={3}
            {...register("excerpt")}
          />
        </div>

        <ImageUpload
          value={coverImage}
          onChange={setCoverImage}
          label="Cover Image"
        />

        <div className="space-y-2">
          <Label>Content *</Label>
          <TipTapEditor content={content} onChange={setContent} />
        </div>
      </div>
    </div>
  );
}
