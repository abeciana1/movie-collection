import Image from "next/image";
import Link from "next/link";
import { genreCard, genreCardImage, genreCardTitle } from "./GenreCard.variants";

interface GenreCardProps {
  name: string;
  image: {
    src: string;
    height: number;
    width: number;
  };
  index: number;
}

export const GenreCard = ({ name, image, index }: GenreCardProps) => {
  return (
    <Link
      href={`/genre/${name.toLowerCase()}`}
      className={genreCard}
    >
      <div className={genreCardImage}>
        <Image
          src={image.src}
          alt={name}
          width={178}
          height={100}
          className="h-full w-full object-cover"
          loading={index < 6 ? "eager" : "lazy"}
        />
      </div>

      <div className={genreCardTitle}>
        {name}
      </div>
    </Link>
  );
};