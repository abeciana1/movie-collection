import { getMovieDetailsTMDB } from "@/lib/tmdb/movie"
import { MediaDetailsPage } from "@/components/movie/PageTemplates/MediaDetailsPage"
import type { TmdbMovieDetails } from "@/types/api-response/movie";
import { Metadata } from "next/dist/lib/metadata/types/metadata-interface";

export const generateMetadata = async ({ params }: PageProps<"/movie/[id]">): Promise<Metadata> => {
  const { id } = await params;
  const movie = await getMovieDetailsTMDB(id);
  return {
    title: `Reelhouse | ${movie.title}`,
    description: movie.overview,
  };
}

interface MovieDetailPageParams {
  params: Promise<{ movie: TmdbMovieDetails }>
}

const MovieDetailPage = async ({ params }: PageProps<"/movie/[id]">) => {
  const { id } = await params;
  const movie = await getMovieDetailsTMDB(id);
  return (
    <MediaDetailsPage
      title={movie.title}
      original_title={movie.original_title}
      overview={movie.overview}
      tagline={movie.tagline}
      release_date={movie.release_date}
      poster_path={movie.poster_path}
      backdrop_path={movie.backdrop_path}
      runtime={movie.runtime}
      genres={movie.genres}
      belongs_to_collection={movie.belongs_to_collection}
      homepage={movie.homepage}
      status={movie.status}
      credits={movie.credits.cast}
      videos={movie.videos.results}
      logos={movie.images.logos}
      backdrops={movie.images.backdrops}
      rating={movie.rating}
    />
  )
}

export default MovieDetailPage