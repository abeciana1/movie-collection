import type { TmdbMovieDetails } from "@/types/api-response/movie";

type ReleaseCountries = TmdbMovieDetails["release_dates"]["results"];

export const getMovieCertification = (
  results: ReleaseCountries = [],
  region = "US",
): string | null => {
  const country = results.find(
    (result) => result.iso_3166_1 === region,
  );

  if (!country) return null;

  const certifiedReleases = country.release_dates.filter(
    (release) => release.certification?.trim(),
  );

  const theatricalRelease = certifiedReleases.find(
    (release) => release.type === 3,
  );

  const preferredRelease = theatricalRelease ?? certifiedReleases[0];

  return preferredRelease?.certification.trim() ?? null;
};