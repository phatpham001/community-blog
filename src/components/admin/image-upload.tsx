"use client";

import { useRef, useState, useTransition } from "react";
import Image from "next/image";
import { ImagePlus, X, Loader2 } from "lucide-react";
import { uploadImage } from "@/actions/upload";
import { Button } from "@/components/ui/button";
import { toast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";

interface ImageUploadProps {
  value: string;
  onChange: (url: string) => void;
  label?: string;
}

export function ImageUpload({
  value,
  onChange,
  label = "Cover Image",
}: ImageUploadProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [isPending, startTransition] = useTransition();
  const [preview, setPreview] = useState<string>(value);

  function handleFile(file: File) {
    // Optimistic local preview
    const localUrl = URL.createObjectURL(file);
    setPreview(localUrl);

    const formData = new FormData();
    formData.append("file", file);

    startTransition(async () => {
      const result = await uploadImage(formData);
      if (result.success) {
        onChange(result.url);
        setPreview(result.url);
        toast({ title: "Image uploaded successfully" });
      } else {
        setPreview(value); // revert
        toast({ title: result.error, variant: "destructive" });
      }
    });
  }

  function handleDrop(e: React.DragEvent) {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    if (file) handleFile(file);
  }

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (file) handleFile(file);
  }

  function handleClear() {
    setPreview("");
    onChange("");
    if (inputRef.current) inputRef.current.value = "";
  }

  return (
    <div className="space-y-2">
      <p className="text-sm font-medium text-[#ededed]">{label}</p>

      {preview ? (
        <div className="relative group rounded-xl overflow-hidden border border-[#262626] aspect-video max-h-56">
          <Image
            src={preview}
            alt="Cover"
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 600px"
            unoptimized={preview.startsWith("blob:")}
          />
          {isPending && (
            <div className="absolute inset-0 bg-[#0a0a0a]/70 flex items-center justify-center">
              <Loader2 className="h-8 w-8 animate-spin text-white" />
            </div>
          )}
          {!isPending && (
            <button
              type="button"
              onClick={handleClear}
              className="absolute top-2 right-2 p-1 rounded-full bg-[#0a0a0a]/80 text-white opacity-0 group-hover:opacity-100 transition-opacity hover:bg-[#0a0a0a]"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>
      ) : (
        <div
          className={cn(
            "relative border-2 border-dashed border-[#262626] rounded-xl p-8 text-center cursor-pointer hover:border-[#404040] transition-colors",
            isPending && "opacity-50 cursor-not-allowed"
          )}
          onClick={() => !isPending && inputRef.current?.click()}
          onDragOver={(e) => e.preventDefault()}
          onDrop={isPending ? undefined : handleDrop}
        >
          {isPending ? (
            <Loader2 className="h-8 w-8 animate-spin text-[#737373] mx-auto" />
          ) : (
            <ImagePlus className="h-8 w-8 text-[#737373] mx-auto mb-2" />
          )}
          <p className="text-sm text-[#737373]">
            {isPending
              ? "Uploading..."
              : "Click or drag to upload a cover image"}
          </p>
          <p className="text-xs text-[#525252] mt-1">
            JPEG, PNG, WebP or GIF · Max 5MB
          </p>
        </div>
      )}

      <input
        ref={inputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp,image/gif"
        className="hidden"
        onChange={handleChange}
        disabled={isPending}
      />
    </div>
  );
}
