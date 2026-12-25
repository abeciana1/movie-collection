import { BackdropImage } from "./BackdropImage"
import { BackdropOverlay } from "./BackdropOverlay"
import { MediaPoster } from "./MediaPoster"
import { getPrimaryBackdrop } from "@/lib/media-filters/get-primary-backdrop"
import type { TmdbLogo } from "@/types/api-response/movie";
import { getTmdbImageUrl } from "@/lib/media-filters/get-tmdb-image-url";

interface BackdropHeaderProps {
  backdrop_path: string | null;
  original_title: string;
  title: string;
  runtime: number | null;
  release_date: string;
  logo_path: string | null;
  poster_path: string | null;
  backdrops: readonly TmdbLogo[];
}

export const BackdropHeader = ({
  backdrop_path,
  original_title,
  title,
  runtime,
  release_date,
  logo_path,
  poster_path,
  backdrops,
}: BackdropHeaderProps) => {
  const primaryBackdrop = getPrimaryBackdrop({ backdrop: backdrop_path, backdrops });
  const primaryBackdropUrl = getTmdbImageUrl(primaryBackdrop, "w1280");
  return (
    <section className="relative min-h-96 w-full">
      <div className="absolute inset-0 overflow-hidden rounded-2xl">
        <BackdropImage
          backdropPath={primaryBackdropUrl}
          altText={title || original_title}
          preload
        />
        <BackdropOverlay />
      </div>
      <div className="relative z-10 flex min-h-96 items-end gap-12 px-12">
        <MediaPoster
          posterPath={poster_path}
          title={title}
          sizes="(max-width: 768px) 128px, 224px"
          className="w-32 translate-y-10 border border-white/70 shadow-xl md:w-56"
        />
      </div>
    </section>
  )
};
