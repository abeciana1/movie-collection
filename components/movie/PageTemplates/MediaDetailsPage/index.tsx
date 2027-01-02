import type {
  TmdbCastMember,
  TmdbMovieBelongsToCollection,
  TmdbVideos,
  TmdbLogo,
  TmdbMovieDetails,
} from "@/types/api-response/movie";
import { BackdropHeader } from "@/components/movie/MediaSections/BackdropHeader";
import { MediaOverview } from "@/components/movie/MediaSections/MediaOverview";
import { UserWidget } from "@/components/movie/MediaSections/UserWidget"
import { getTopCast } from "@/lib/media-filters/get-top-cast"
import { MediaCast } from "@/components/movie/MediaSections/MediaCast"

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
  release_dates: TmdbMovieDetails["release_dates"];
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
  release_dates,
}: MediaDetailsPageProps) => {
  const topCast = getTopCast(credits);
  return (
    <div className="relative flex flex-col gap-5 md:gap-10">
      <BackdropHeader
        backdrop_path={backdrop_path}
        original_title={original_title}
        title={title}
        runtime={runtime}
        release_date={release_date}
        logos={logos}
        poster_path={poster_path}
        backdrops={backdrops}
        release_dates={release_dates}
      />
      <UserWidget/>
      <MediaOverview
        overview={overview}
      />
      <MediaCast cast={topCast} />
    </div>
  );
};
