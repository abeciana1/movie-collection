import type { TmdbCastMember } from "@/types/api-response/movie"

export const getTopCast = (cast: TmdbCastMember[]) => {
  const filterUncredited = cast.filter(castMember => !castMember.character.includes("uncredited"));
  const sorted = filterUncredited.sort((a, b) => a.order - b.order);
  return sorted.slice(0, 10);
}