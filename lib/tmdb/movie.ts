import "server-only";
import { API_EXTERNAL } from "@/lib/api-external/constants";
import { TMDB } from "@/lib/helpers/tmdb-client";
import type { TmdbMovieDetails } from "@/types/api-response/movie";

export const getMovieDetailsTMDB = (id: number | string) =>
  // watch%2Fproviders%2c
  TMDB.get<TmdbMovieDetails>(`${API_EXTERNAL.tmdb.endpoints.movie}/${id}?append_to_response=credits%2cvideos%2cimages%2Crelease_dates&language=en-US`);
