import type { TmdbCastMember, TmdbMovieBelongsToCollection, TmdbVideos, TmdbLogo } from "@/types/api-response/movie";
import { getBestLogo } from "@/lib/media-filters/get-best-logo";
import { BackdropHeader } from "./MediaSections/BackdropHeader";

interface MediaDetailsPageProps {
  id: number;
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
  images: TmdbLogo[]; 
}

export const MediaDetailsPage = ({
  id,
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
BackdropHeader}: MediaDetailsPageProps) => {
  const bestLogo = getBestLogo(images);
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
        status={status}
        tagline={tagline}
      />
    </div>
  );
};