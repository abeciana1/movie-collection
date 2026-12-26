import "server-only";
import { API_EXTERNAL } from "@/lib/api-external/constants";
import { TMDB } from "@/lib/helpers/tmdb-client";
import type { TmdbMovieDetails } from "@/types/api-response/movie";
import { cacheLife, cacheTag } from "next/cache";

export const getMovieDetailsTMDB = async (id: number | string) => {
  "use cache";
  cacheLife("hours");
  cacheTag(`movie-${id}`);
  // watch%2Fproviders%2c
  return TMDB.get<TmdbMovieDetails>(`${API_EXTERNAL.tmdb.endpoints.movie}/${id}`, {
    params: {
      append_to_response: "credits,videos,images,release_dates",
      language: "en-US",
      include_image_language: "en,null"
    },
  });
};
