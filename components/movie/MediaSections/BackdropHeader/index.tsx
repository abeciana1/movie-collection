// import PlaceholderPortrait from "@/public/placeholder-portrait.png";
import { BackdropImage } from "./BackdropImage"
import { BackdropOverlay } from "./BackdropOverlay"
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
    </section>
  )
};
