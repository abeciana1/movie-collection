import { formatRuntime } from "@/lib/media-filters/runtime"
import { format } from "date-fns"
import { cn } from "@/lib/utils"

interface MediaMetadataProps {
  runtime: number | null;
  release_date: string;
  certification: string | null;
  className?: string;
}

export const MediaMetadata = ({
  runtime,
  release_date,
  certification,
  className,
}: MediaMetadataProps) => {
  const formattedRuntime = formatRuntime(runtime);
  return (
    <div className={cn("flex flex-row gap-4 pb-5 ml-5 text-xl", className)}>
      {formattedRuntime && <span>{formattedRuntime}</span>}
      {release_date && <span>{format(new Date(release_date), "yyyy") }</span>}
      {certification && <span>{certification}</span>}
    </div>
  )
}