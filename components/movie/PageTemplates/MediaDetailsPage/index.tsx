import type { TmdbCastMember, TmdbMovieBelongsToCollection, TmdbVideos, TmdbLogo } from "@/types/api-response/movie";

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
  images,
}: MediaDetailsPageProps) => {
  return (
    <div>
      {/* Render the media details here */}
    </div>
  );
};