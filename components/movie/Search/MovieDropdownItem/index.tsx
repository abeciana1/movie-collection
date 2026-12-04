import Image from "next/image";
import Link from "next/link";
import { format } from "date-fns";
import PlaceholderPortrait from "@/public/placeholder-portrait.png";

export interface MovieDropdownItemProps {
  id: number;
  title: string;
  poster_path: string | null;
  release_date: string | null;
  setSearchQuery: (query: string) => void;
  movie_type: "movie" | "tv";
}

export const MovieDropdownItem = ({
  id,
  title,
  poster_path,
  release_date,
  setSearchQuery,
  movie_type
}: MovieDropdownItemProps) => {
  return (
    <Link href={`/${movie_type}/${id}`} onClick={() => setSearchQuery("")} className="flex items-center gap-4">
      <Image
        src={
          poster_path
            ? `https://media.themoviedb.org/t/p/original/${poster_path}`
            : PlaceholderPortrait.src
        }
        alt={`${title} - Movie Poster`}
        width={50}
        height={75}
        className="w-10"
      />
      <div>
        <p className="font-semibold">{title}</p>
        <p>{release_date ? format(new Date(release_date), "yyyy") : ""}</p>
      </div>
    </Link>
  );
};
