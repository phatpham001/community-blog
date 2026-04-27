import { z } from "zod";

export const createPostSchema = z.object({
  title: z
    .string()
    .min(3, "Title must be at least 3 characters")
    .max(120, "Title must be at most 120 characters"),
  slug: z
    .string()
    .min(3, "Slug must be at least 3 characters")
    .max(100, "Slug must be at most 100 characters")
    .regex(/^[a-z0-9-]+$/, "Slug can only contain lowercase letters, numbers and hyphens"),
  excerpt: z
    .string()
    .max(300, "Excerpt must be at most 300 characters")
    .optional(),
  content: z.string().min(1, "Content is required"),
  category: z.string().min(1, "Category is required"),
  coverImage: z.string().url("Invalid image URL").optional().or(z.literal("")),
  published: z.boolean().optional().default(false),
});

export const updatePostSchema = createPostSchema.partial().extend({
  id: z.string().cuid(),
});

export type CreatePostInput = z.infer<typeof createPostSchema>;
export type UpdatePostInput = z.infer<typeof updatePostSchema>;
