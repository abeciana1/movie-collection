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
  offerLazy: boolean;
}

export const GenreCard = ({ name, image, index, offerLazy = true }: GenreCardProps) => {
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
          loading={offerLazy ? "lazy" : index < 6 ? "eager" : "lazy"}
        />
      </div>

      <div className={genreCardTitle}>
        {name}
      </div>
    </Link>
  );
};