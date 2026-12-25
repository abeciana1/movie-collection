import Image from "next/image";
import ProjectorPlaceholder from "@/public/Projector.png"

interface BackdropImageProps {
  backdropPath: string | null;
  altText: string;
  preload?: boolean;
  className?: string;
}

export const BackdropImage = ({
  backdropPath,
  altText,
  preload,
  className
}: BackdropImageProps) => {
  return (
    <>
      <Image
        src={backdropPath ? `https://media.themoviedb.org/t/p/original/${backdropPath}` : ProjectorPlaceholder.src}
        alt={altText || "Placeholder of an old style projector playing"}
        fill
        className={className}
        priority={preload}
        sizes="100vw"
        objectFit="cover"
        objectPosition="center"
      />
    </>
  )
}