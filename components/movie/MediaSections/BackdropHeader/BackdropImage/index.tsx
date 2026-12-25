import Image from "next/image";
import ProjectorPlaceholder from "@/public/Projector.png"
import { cn } from "@/lib/utils";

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
        src={backdropPath || ProjectorPlaceholder.src}
        alt={altText || "Placeholder of an old style projector playing"}
        fill
        className={cn("object-cover object-center", className)}
        priority={preload}
        sizes="100vw"
      />
    </>
  )
}