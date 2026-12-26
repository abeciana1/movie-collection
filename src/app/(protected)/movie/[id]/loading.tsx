import { Skeleton } from "@/components/ui/skeleton";

const MovieDetailLoadingPage = () => {
  return (
    <>
      <div className="relative flex flex-col gap-6">
        <Skeleton className="h-72 w-full" />
        <Skeleton className="h-10 w-1/2" />
        <div className="relative flex flex-col gap-3">
          <Skeleton className="h-2 w-1/4" />
          <Skeleton className="h-2 w-1/4" />
          <Skeleton className="h-2 w-1/4" />
        </div>
        <Skeleton className="h-10 w-1/2" />
        <div className="relative flex gap-6">
          {/* cast */}
          <Skeleton className="h-30 w-30" />
          <Skeleton className="h-30 w-30" />
          <Skeleton className="h-30 w-30" />
          <Skeleton className="h-30 w-30" />
          <Skeleton className="h-30 w-30" />
        </div>
      </div>
    </>
  )
}

export default MovieDetailLoadingPage;