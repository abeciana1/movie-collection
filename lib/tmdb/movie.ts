import "server-only";
import { API_EXTERNAL } from "@/lib/api-external/constants";
import { TMDB } from "@/lib/helpers/tmdb-client";
import type { TmdbMovieDetails } from "@/types/api-response/movie";

export const getMovieDetailsTMDB = (id: number | string) =>
  TMDB.get<TmdbMovieDetails>(`${API_EXTERNAL.tmdb.endpoints.movie}/${id}?append_to_response=watch%2Fproviders%2ccredits%2cvideos%2cimages&language=en-US`);
