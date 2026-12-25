import type { TmdbLogo } from "@/types/api-response/movie"

interface GetPrimaryBackdropArgs {
  backdrop: string | null | undefined;
  backdrops: readonly TmdbLogo[];
}

export const getPrimaryBackdrop = ({
  backdrop,
  backdrops = []
}: GetPrimaryBackdropArgs): string | null => {
  if (backdrop) return backdrop;
  if (backdrops.length < 1) return null

  const neutralBackdrop = backdrops.find(
    (backdrop) =>
      backdrop.iso_639_1 === null && backdrop.file_path,
  );

  return (
    neutralBackdrop?.file_path ??
    backdrops.find((backdrop) => backdrop.file_path)?.file_path ??
    null
  )
  
}