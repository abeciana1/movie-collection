import type { MovieDropdownItemProps } from "../MovieDropdownItem"
import Image from "next/image";
import Link from "next/link";
import { format } from "date-fns";

interface PageMovieCardProps extends MovieDropdownItemProps {
  index: number;
}

export const PageMovieCard = ({
  id,
  title,
  poster_path,
  release_date,
  index
}: PageMovieCardProps) => {
  return (
    <Link href={`/movie/${id}`} className="w-fit relative mx-auto">
      <Image
        src={
          poster_path
            ? `https://media.themoviedb.org/t/p/original/${poster_path}`
            : "/path/to/poster.jpg"
        }
        alt={`${title} - Movie Poster`}
        width={150}
        height={225}
        className="mx-auto"
        loading={index < 7 ? "eager" : "lazy"}
      />
      <div className="text-center">
        <p className="font-semibold">{title}</p>
        <p>{release_date ? format(new Date(release_date), "yyyy") : ""}</p>
      </div>
    </Link>
  )
}