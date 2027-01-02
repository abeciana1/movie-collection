import type { TmdbCastMember } from "@/types/api-response/movie"


interface MediaCastProps {
  cast: TmdbCastMember[];
}

export const MediaCast = ({ cast }: MediaCastProps) => {
  return (
    <ul></ul>
  )
}