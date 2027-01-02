import { BackdropImage } from "../BackdropImage"
import { BackdropOverlay } from "../BackdropOverlay"
import { MediaPoster } from "../MediaPoster"
import { getPrimaryBackdrop } from "@/lib/media-filters/get-primary-backdrop"
import type { TmdbLogo, TmdbMovieDetails } from "@/types/api-response/movie";
import { getTmdbImageUrl } from "@/lib/media-filters/get-tmdb-image-url";
import { cn } from "@/lib/utils";
import { getMovieCertification } from "@/lib/data-transform/get-movie-certification";
import { MediaTitle } from "../MediaTitle"
import { getBestLogo } from "@/lib/media-filters/get-best-logo";
import { AdaptiveBackdropText } from "./contrast/AdaptiveBackdropText";
import { MediaMetadata } from "@/components/movie/MediaSections/MediaMetadata"
import { UserWidget } from "@/components/movie/MediaSections/UserWidget"

interface BackdropHeaderProps {
  backdrop_path: string | null;
  original_title: string;
  title: string;
  runtime: number | null;
  release_date: string;
  logos: TmdbLogo[];
  poster_path: string | null;
  backdrops: readonly TmdbLogo[];
  release_dates: TmdbMovieDetails["release_dates"];
}

export const BackdropHeader = ({
  backdrop_path,
  original_title,
  title,
  runtime,
  release_date,
  release_dates,
  logos,
  poster_path,
  backdrops,
}: BackdropHeaderProps) => {
  const primaryBackdrop = getPrimaryBackdrop({ backdrop: backdrop_path, backdrops });
  const primaryBackdropUrl = getTmdbImageUrl(primaryBackdrop, "w1280");
  const bestLogo = getBestLogo(logos);
  const logoPath = getTmdbImageUrl(bestLogo?.file_path || null, "original");
  const certification = getMovieCertification(release_dates.results);
  return (
    <>
      <section data-backdrop="" className="relative w-full">
        <div data-backdrop-art="" className="absolute inset-0 overflow-hidden rounded-2xl">
          <BackdropImage
            backdropPath={primaryBackdropUrl}
            altText={title || original_title}
            preload
          />
          <BackdropOverlay className="opacity-40 md:opacity-100" />
        </div>
        <div
          className={cn(
            "relative z-10 flex items-end justify-center md:justify-start",
            "min-h-72 md:min-h-80 lg:min-h-96",
            "gap-4 md:gap-6 lg:gap-12",
            "px-4 md:px-6 lg:px-12",
          )}
        >
          <MediaPoster
            posterPath={poster_path}
            title={title}
            sizes="(min-width: 1024px) 224px"
            className={cn(
              "w-48 md:w-56 lg:w-56",
              "translate-y-10",
              "rounded-xl md:rounded-2xl",
              "border-2 border-white/70 shadow-xl",
            )}
          />
          <div className="hidden sm:block">
            <AdaptiveBackdropText key={primaryBackdropUrl ?? title}>
              <MediaTitle
                title={title}
                logoPath={logoPath}
                height={bestLogo?.height || 0}
                width={bestLogo?.width || 0}
                className="text-inherit"
              />
              <UserWidget />
              <MediaMetadata
                runtime={runtime}
                release_date={release_date}
                certification={certification}
              />
            </AdaptiveBackdropText>
          </div>
        </div>
      </section>
      <div className="mt-14 text-center block sm:hidden relative z-10">
        <MediaTitle
          title={title}
          logoPath={null}
          width={0}
          height={0}
        />
        <UserWidget />
        <MediaMetadata
          runtime={runtime}
          release_date={release_date}
          certification={certification}
          className="text-center justify-center font-semibold pt-5"
        />
      </div>
    </>
  )
};
