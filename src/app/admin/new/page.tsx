import type { Metadata } from "next";
import { PostEditorForm } from "@/components/admin/post-editor-form";

export const metadata: Metadata = { title: "New Post" };

export default function NewPostPage() {
  return <PostEditorForm />;
}
