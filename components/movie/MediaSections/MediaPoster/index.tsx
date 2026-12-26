import PlaceholderPortrait from "@/public/placeholder-portrait.png";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { getTmdbImageUrl } from "@/lib/media-filters/get-tmdb-image-url"
import type { TmdbPosterSize } from "@/types/movie/images"

interface MediaPosterProps {
  posterPath: string | null | undefined;
  title: string;
  size?: TmdbPosterSize;
  sizes?: string;
  className?: string;
}

export const MediaPoster = ({
  posterPath,
  title,
  size = "w500",
  sizes = "224px",
  className,
}: MediaPosterProps) => {
  const imageURL = getTmdbImageUrl(posterPath, size);

  return (
    <div
      className={cn(
        "relative aspect-[2/3] shrink-0 overflow-hidden rounded-2xl",
        className,
      )}
    >
      <Image
        src={imageURL || PlaceholderPortrait.src}
        alt={title}
        fill
        sizes={sizes}
        className="object-cover"
      />
    </div>
  )
}