import { Heading } from "@/components/ui/Heading";
import { cn } from "@/lib/utils";
import Image from "next/image";

interface MediaTitleProps {
  title: string;
  logoPath: string | null;
  className?: string;
  width: number;
  height: number;
}

export const MediaTitle = ({
  title,
  logoPath,
  className,
  width,
  height,
}: MediaTitleProps) => {
  return (
    <Heading
      level={1}
      className={cn(
        className,
      )}
    >
      {logoPath ? (
        <Image
          src={logoPath}
          alt={title}
          width={width}
          height={height}
          className="h-auto w-auto max-h-36 max-w-full object-contain object-left lg:max-w-120"
        />
      ) : (
        title
      )}
    </Heading>
  );
};