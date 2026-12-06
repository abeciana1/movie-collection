import { NextResponse } from "next/server";
import { ApiError } from "@/lib/api-external/types";
import { getMovieDetailsTMDB } from "@/lib/tmdb/movie";
import logger from "@/lib/helpers/logger"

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
    logger("log", `Fetched movie details for ID: ${movieId}`);
    logger("log", "Movie details:", movie);
    return NextResponse.json(movie);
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
