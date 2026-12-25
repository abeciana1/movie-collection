import type { TmdbCastMember, TmdbMovieBelongsToCollection, TmdbVideos, TmdbLogo } from "@/types/api-response/movie";
import { getBestLogo } from "@/lib/media-filters/get-best-logo";
import { BackdropHeader } from "@/components/movie/MediaSections/BackdropHeader";

interface MediaDetailsPageProps {
  title: string;
  original_title: string;
  overview: string;
  tagline: string | null;
  status: string;
  poster_path: string | null;
  backdrop_path: string | null;
  release_date: string;
  runtime: number | null;
  genres: { id: number; name: string }[];
  belongs_to_collection: TmdbMovieBelongsToCollection;
  homepage: string | null;
  credits: TmdbCastMember[];
  videos: TmdbVideos[];
  logos: TmdbLogo[];
  backdrops: TmdbLogo[]; 
}

export const MediaDetailsPage = ({
  title,
  original_title,
  overview,
  tagline,
  status,
  poster_path,
  backdrop_path,
  release_date,
  runtime,
  genres,
  belongs_to_collection,
  homepage,
  credits,
  videos,
  logos,
  backdrops,
}: MediaDetailsPageProps) => {
  const bestLogo = getBestLogo(logos);
  return (
    <div>
      <BackdropHeader
        backdrop_path={backdrop_path}
        original_title={original_title}
        title={title}
        runtime={runtime}
        release_date={release_date}
        logo_path={bestLogo?.file_path || null}
        poster_path={poster_path}
        backdrops={backdrops}
      />
    </div>
  );
};