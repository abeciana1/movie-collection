import "server-only";
import { API_EXTERNAL } from "@/lib/api-external/constants";
import { TMDB } from "@/lib/helpers/tmdb-client";
import type { TmdbMovieDetails } from "@/types/api-response/movie";

export const getMovieDetailsTMDB = (id: number) =>
  TMDB.get<TmdbMovieDetails>(`${API_EXTERNAL.tmdb.endpoints.movie}/${id}`);
