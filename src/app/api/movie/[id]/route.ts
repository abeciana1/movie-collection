import { NextResponse } from "next/server";
import { ApiError } from "@/lib/api-external/types";
import { getMovieDetailsTMDB } from "@/lib/tmdb/movie";
import type { TmdbCastMember } from "@/types/api-response/movie"

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  const movieId = Number(id);

  if (!/^\d+$/.test(id) || !Number.isSafeInteger(movieId) || movieId <= 0) {
    return NextResponse.json(
      { message: "Movie ID must be a positive integer." },
      { status: 400 },
    );
  }

  try {
    const movie = await getMovieDetailsTMDB(movieId);
    const credits = movie.credits.cast.filter((castMember: TmdbCastMember) => {
      return castMember.known_for_department === "Acting";
    });
    const movieRating = movie.release_dates.results.filter(rating => {
      if (rating.iso_3166_1 === "US") {
        return rating.release_dates.find(releaseDate => releaseDate.certification);
      }
    });
    const movieResponse = {
      backdrop_path: movie.backdrop_path,
      title: movie.title,
      original_title: movie.original_title,
      overview: movie.overview,
      tagline: movie.tagline,
      id: movie.id,
      release_date: movie.release_date,
      poster_path: movie.poster_path,
      runtime: movie.runtime,
      genres: movie.genres,
      belongs_to_collection: movie.belongs_to_collection,
      homepage: movie.homepage,
      // "watch/providers": movie["watch/providers"].results.US,
      status: movie.status,
      credits,
      videos: movie.videos,
      images: movie.images.logos,
      backdrops: movie.images.backdrops,
      rating: movieRating,
    };
    return NextResponse.json(movieResponse);
  } catch (error) {
    if (error instanceof ApiError && error.status === 404) {
      return NextResponse.json({ message: "Movie not found." }, { status: 404 });
    }

    return NextResponse.json(
      { message: "Unable to load movie details." },
      { status: 502 },
    );
  }
}
