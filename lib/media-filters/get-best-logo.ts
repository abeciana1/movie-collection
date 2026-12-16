import { TmdbLogo } from "@/types/api-response/movie";

export const getBestLogo = (logos: TmdbLogo[]): TmdbLogo | null => {
  const filteredLogos = logos.filter(logo => logo.iso_639_1 === "en");

  const scoredLogos = filteredLogos.map((logo) => {
    let score = 0

    // logo width scoring
    if (logo.width >= 960) score += 30;
    else if (logo.width >= 700) score += 20;
    else if (logo.width >= 500) score += 10;

    // logo aspect ratio scoring
    if (logo.aspect_ratio >= 3.0 && logo.aspect_ratio <= 4.0) score += 40;
    else if (logo.aspect_ratio >= 2.5 && logo.aspect_ratio <= 4.5) score += 30;
    else if (logo.aspect_ratio >= 2.0 && logo.aspect_ratio <= 5.0) score += 20;
    else if (logo.aspect_ratio >= 1.5 && logo.aspect_ratio <= 6.0) score += 10;

    // logo vote avg scoring
    score += logo.vote_average

    if (logo.vote_count >= 20) score += 5;
    else if (logo.vote_count >= 10) score += 3;
    else if (logo.vote_count >= 5) score += 2;
    else if (logo.vote_count >= 1) score += 1;

    return {
      logo,
      score
    }
  })

  const sortedLogos = scoredLogos.sort((a,b) => b.score - a.score);
  return sortedLogos.length > 0 ? sortedLogos[0].logo : null;
}