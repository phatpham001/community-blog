"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { createPostSchema, type CreatePostInput } from "@/lib/validations";
import { createPost } from "@/actions/posts";
import { generateSlug } from "@/lib/utils";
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

export function PostEditorForm() {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [content, setContent] = useState("");
  const [coverImage, setCoverImage] = useState("");
  const [category, setCategory] = useState("General");
  const [slugEdited, setSlugEdited] = useState(false);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } = useForm<CreatePostInput>({ resolver: zodResolver(createPostSchema) as any,
    defaultValues: {
      title: "",
      slug: "",
      excerpt: "",
      content: "",
      category: "General",
      coverImage: "",
      published: false,
    },
  });

  const title = watch("title");

  function handleTitleChange(e: React.ChangeEvent<HTMLInputElement>) {
    setValue("title", e.target.value);
    if (!slugEdited) {
      setValue("slug", generateSlug(e.target.value));
    }
  }

  function onSubmit(published: boolean) {
    handleSubmit((data) => {
      startTransition(async () => {
        const result = await createPost({
          ...(data as CreatePostInput),
          content,
          coverImage,
          category,
          published,
        });

        if (result.success) {
          toast({
            title: published ? "Post published!" : "Draft saved!",
            description: published
              ? "Your post is now live."
              : "You can find it in your dashboard.",
          });
          if (!published) {
            router.push("/admin");
          }
        } else {
          toast({ title: result.error, variant: "destructive" });
        }
      });
    })();
  }

  return (
    <div className="px-4 sm:px-6 lg:px-8 py-8 max-w-4xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-2xl font-bold text-white">New Post</h1>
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
            Save Draft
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
        {/* Title */}
        <div className="space-y-2">
          <Label htmlFor="title">Title *</Label>
          <Input
            id="title"
            placeholder="Enter post title..."
            className="text-lg h-12"
            {...register("title")}
            onChange={handleTitleChange}
          />
          {errors.title && (
            <p className="text-xs text-red-400">{errors.title.message}</p>
          )}
        </div>

        {/* Slug */}
        <div className="space-y-2">
          <Label htmlFor="slug">Slug *</Label>
          <div className="flex items-center gap-2">
            <span className="text-sm text-[#737373] select-none">/blog/</span>
            <Input
              id="slug"
              placeholder="post-url-slug"
              {...register("slug")}
              onChange={(e) => {
                setSlugEdited(true);
                setValue("slug", e.target.value);
              }}
            />
          </div>
          {errors.slug && (
            <p className="text-xs text-red-400">{errors.slug.message}</p>
          )}
        </div>

        {/* Category */}
        <div className="space-y-2">
          <Label>Category *</Label>
          <Select value={category} onValueChange={(v) => { setCategory(v); setValue("category", v); }}>
            <SelectTrigger>
              <SelectValue placeholder="Select category" />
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

        {/* Excerpt */}
        <div className="space-y-2">
          <Label htmlFor="excerpt">Excerpt</Label>
          <Textarea
            id="excerpt"
            placeholder="A short summary of your post (optional)..."
            className="resize-none"
            rows={3}
            {...register("excerpt")}
          />
          {errors.excerpt && (
            <p className="text-xs text-red-400">{errors.excerpt.message}</p>
          )}
        </div>

        {/* Cover Image */}
        <ImageUpload
          value={coverImage}
          onChange={setCoverImage}
          label="Cover Image"
        />

        {/* Content Editor */}
        <div className="space-y-2">
          <Label>Content *</Label>
          <TipTapEditor
            content={content}
            onChange={setContent}
            placeholder="Write your post content here..."
          />
          {content.length === 0 && errors.content && (
            <p className="text-xs text-red-400">{errors.content.message}</p>
          )}
        </div>

        {/* Mobile action buttons */}
        <div className="flex items-center gap-2 sm:hidden pt-4 border-t border-[#262626]">
          <Button
            variant="outline"
            onClick={() => onSubmit(false)}
            disabled={isPending}
            className="flex-1 gap-2"
          >
            <Save className="h-4 w-4" />
            Save Draft
          </Button>
          <Button
            onClick={() => onSubmit(true)}
            disabled={isPending}
            className="flex-1 gap-2"
          >
            <Globe className="h-4 w-4" />
            Publish
          </Button>
        </div>
      </div>
    </div>
  );
}
