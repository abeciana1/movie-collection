"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { genreCard, genreCardImage, genreCardTitle } from "./GenreCard.variants";
import { Skeleton } from "@/components/ui/skeleton"
import { cn } from "@/lib/utils";

interface GenreCardProps {
  name: string;
  image: {
    src: string;
    height: number;
    width: number;
  };
  index: number;
  offerLazy: boolean;
}

export const GenreCard = ({ name, image, index, offerLazy = true }: GenreCardProps) => {
  const [settledImageSrc, setSettledImageSrc] = useState<string | null>(null);
  const isLoading = settledImageSrc !== image.src;

  return (
    <Link
      href={`/genre/${name.toLowerCase()}`}
      className={genreCard}
    >
      <div className={cn(genreCardImage, "relative")}>
        {isLoading && (
          <GenreCardLoading className="absolute inset-0 h-full w-full" />
        )}
        <Image
          src={image.src}
          alt={name}
          width={178}
          height={100}
          className="relative h-full w-full object-cover"
          loading={offerLazy && index > 0 ? "lazy" : "eager"}
          onLoad={() => setSettledImageSrc(image.src)}
          onError={() => setSettledImageSrc(image.src)}
        />
      </div>

      <div className={genreCardTitle}>
        {name}
      </div>
    </Link>
  );
};

export const GenreCardLoading = ({ className }: { className?: string }) => {
  return (
    <Skeleton
      aria-hidden="true"
      className={cn("aspect-video w-44.5 shrink-0 rounded-lg", className)}
    />
  )
}
