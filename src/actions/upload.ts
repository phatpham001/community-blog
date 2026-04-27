"use server";

import { auth } from "@clerk/nextjs/server";
import { createAdminClient, STORAGE_BUCKET } from "@/lib/supabase";

export type UploadResult =
  | { success: true; url: string; path: string }
  | { success: false; error: string };

const ALLOWED_MIME_TYPES = ["image/jpeg", "image/png", "image/webp", "image/gif"];
const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB

export async function uploadImage(formData: FormData): Promise<UploadResult> {
  const { userId } = await auth();
  if (!userId) return { success: false, error: "Unauthorized" };

  const file = formData.get("file") as File | null;
  if (!file) return { success: false, error: "No file provided" };

  if (!ALLOWED_MIME_TYPES.includes(file.type)) {
    return {
      success: false,
      error: "Invalid file type. Only JPEG, PNG, WebP and GIF are allowed.",
    };
  }

  if (file.size > MAX_FILE_SIZE) {
    return { success: false, error: "File too large. Maximum 5MB allowed." };
  }

  const ext = file.name.split(".").pop()?.toLowerCase() ?? "jpg";
  const safeName = `${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`;
  const path = `posts/${userId}/${safeName}`;

  const buffer = Buffer.from(await file.arrayBuffer());

  const supabase = createAdminClient();
  const { error } = await supabase.storage
    .from(STORAGE_BUCKET)
    .upload(path, buffer, {
      contentType: file.type,
      upsert: false,
    });

  if (error) {
    return { success: false, error: error.message };
  }

  const { data } = supabase.storage.from(STORAGE_BUCKET).getPublicUrl(path);

  return { success: true, url: data.publicUrl, path };
}
