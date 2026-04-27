export interface Post {
  id: string;
  title: string;
  slug: string;
  excerpt: string | null;
  content: string;
  coverImage: string | null;
  category: string;
  published: boolean;
  authorId: string;
  authorName: string;
  authorImage: string | null;
  readingTime: number | null;
  createdAt: Date;
  updatedAt: Date;
}

export type PostPreview = Pick<
  Post,
  | "id"
  | "title"
  | "slug"
  | "excerpt"
  | "coverImage"
  | "category"
  | "authorName"
  | "authorImage"
  | "readingTime"
  | "createdAt"
  | "published"
>;

export interface Category {
  name: string;
  slug: string;
  count?: number;
}

export const CATEGORIES = [
  "General",
  "Technology",
  "Design",
  "Business",
  "Tutorial",
  "Opinion",
  "News",
] as const;

export type CategoryName = (typeof CATEGORIES)[number];
