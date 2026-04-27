import Link from "next/link";
import Image from "next/image";
import { Clock, Calendar } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { formatDateShort } from "@/lib/utils";
import type { PostPreview } from "@/types";

interface PostCardProps {
  post: PostPreview;
}

export function PostCard({ post }: PostCardProps) {
  return (
    <article className="group relative flex flex-col sm:flex-row gap-4 border-b border-[#262626] py-8 last:border-0 first:pt-0">
      {/* Cover Image */}
      {post.coverImage && (
        <div className="sm:w-40 sm:flex-shrink-0">
          <Link href={`/blog/${post.slug}`}>
            <div className="relative aspect-video sm:aspect-square overflow-hidden rounded-lg border border-[#262626]">
              <Image
                src={post.coverImage}
                alt={post.title}
                fill
                className="object-cover transition-transform duration-300 group-hover:scale-105"
                sizes="(max-width: 640px) 100vw, 160px"
              />
            </div>
          </Link>
        </div>
      )}

      {/* Content */}
      <div className="flex flex-col gap-2 flex-1 min-w-0">
        <div className="flex items-center gap-2 flex-wrap">
          <Badge variant="secondary">{post.category}</Badge>
        </div>

        <Link href={`/blog/${post.slug}`}>
          <h2 className="text-xl font-semibold text-white leading-snug group-hover:text-white/80 transition-colors line-clamp-2">
            {post.title}
          </h2>
        </Link>

        {post.excerpt && (
          <p className="text-sm text-[#737373] line-clamp-2 leading-relaxed">
            {post.excerpt}
          </p>
        )}

        {/* Meta */}
        <div className="flex items-center gap-4 mt-auto pt-2">
          {post.authorImage && (
            <div className="flex items-center gap-2">
              <div className="relative h-6 w-6 rounded-full overflow-hidden border border-[#262626]">
                <Image
                  src={post.authorImage}
                  alt={post.authorName}
                  fill
                  className="object-cover"
                  sizes="24px"
                />
              </div>
              <span className="text-xs text-[#737373]">{post.authorName}</span>
            </div>
          )}

          <div className="flex items-center gap-1 text-xs text-[#737373]">
            <Calendar className="h-3 w-3" />
            <time dateTime={new Date(post.createdAt).toISOString()}>
              {formatDateShort(post.createdAt)}
            </time>
          </div>

          {post.readingTime && (
            <div className="flex items-center gap-1 text-xs text-[#737373]">
              <Clock className="h-3 w-3" />
              <span>{post.readingTime} min read</span>
            </div>
          )}
        </div>
      </div>
    </article>
  );
}
