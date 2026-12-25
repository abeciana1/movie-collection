import type { TmdbImageSize } from "@/types/movie/images";

const TMDB_IMAGE_BASE_URL = "https://image.tmdb.org/t/p";

export const getTmdbImageUrl = (
  path: string | null | undefined,
  size: TmdbImageSize,
): string | null => {
  if (!path) return null;

  return `${TMDB_IMAGE_BASE_URL}/${size}/${path.replace(/^\/+/, "")}`;
};