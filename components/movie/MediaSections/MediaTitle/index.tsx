import { Heading } from "@/components/ui/Heading";
import { cn } from "@/lib/utils";
import Image from "next/image";

interface MediaTitleProps {
  title: string;
  logoPath: string | null;
  className?: string;
  hidden?: boolean;
  width: number;
  height: number;
}

export const MediaTitle = ({
  title,
  logoPath,
  className,
  hidden = false,
  width,
  height
}: MediaTitleProps) => {
  return (
    <div>
      {logoPath && !hidden && (
        <Image
          src={logoPath}
          alt={`${title} logo`}
          width={width}
          height={height}
          className="object-left object-contain"
        />
      )}
      <Heading level={1} className={cn(className, {
        "sr-only": hidden || !logoPath
      })}>
        {title}
      </Heading>
    </div>
  )
}