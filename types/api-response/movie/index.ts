import type { DiaryEntryT } from "@/types/api-response/diary-entry" 
import type { MediaItemT } from "@/types/api-response/media-item"
import type { WatchlistItemT, ApiWatchlistItemAttributes } from "@/types/api-response/watchlist-item"

export type MovieT = {
  id: string;
  title: string;
  posterPath?: string;
  releaseYear?: number;
  tmdbId?: number;
  notes?: DiaryEntryT[];
  mediaItems?: MediaItemT[];
  watchlistItems?: WatchlistItemT[];
  createdAt: string;
  updatedAt: string;
  _count?: {
    mediaItems?: MediaItemT[];
    watchlistItems?: WatchlistItemT[];
  }
}

export interface ApiMovieAttributes extends Pick<MovieT,
  "title" | "posterPath" | "releaseYear" | "tmdbId" | "notes"> {
    watchlistItems: ApiWatchlistItemAttributes[];
  }

export interface ApiMovieResponse {
  mediaType: "tv" | "movie" | "person";
}

export interface TMDBMovie {
  id: number;
  title: string;
  originalTitle: string;
  posterPath: string;
  releaseDate: string;
  // overview: string;
  // mediaType: string;
  // genreIds: number[];
}

export interface TmdbMovieDetails {
  id: number;
  title: string;
  original_title: string;
  overview: string;
  tagline: string | null;
  status: string;
  poster_path: string | null;
  backdrop_path: string | null;
  release_date: string;
  runtime: number | null;
  genres: { id: number; name: string }[];
  belongs_to_collection: TmdbMovieBelongsToCollection;
  homepage: string | null;
  // "watch/providers": {
  //   results: {
  //     US: {
  //       rent: TmdbWatchProvider[];
  //       buy: TmdbWatchProvider[];
  //       flatrate: TmdbWatchProvider[];
  //     };
  //   };
  // };
  credits: {
    cast: TmdbCastMember[];
  };
  videos: {
    results: TmdbVideos[];
  };
  images: {
    logos: TmdbLogo[];
    backdrops: TmdbLogo[];
  }
  release_dates: {
    results: {
      iso_3166_1: string;
      release_dates: {
        certification: string;
        iso_639_1: string | null;
        release_date: string;
        type: number;
      }[];
    }[]
  };
  rating: string;
}

export interface TmdbMovieBelongsToCollection {
  id: number;
  name: string;
  poster_path: string | null;
  backdrop_path: string | null;
}

// export interface TmdbWatchProvider {
//   rent: TmdbWatchProviderItem[];
//   flatrate: TmdbWatchProviderItem[];
//   buy: TmdbWatchProviderItem[];
// }

// export interface TmdbWatchProviderItem {
//   logo_path: string;
//   provider_id: number;
//   provider_name: string;
//   display_priority: number;
// }

export interface TmdbCastMember {
  gender: 0 | 1;
  id: number;
  name: string;
  profile_path: string | null;
  character: string;
  known_for_department: string;
  order: number;
}

export interface TmdbLogo {
  aspect_ratio: number;
  file_path: string;
  height: number;
  iso_639_1: string | null; // language
  width: number;
  iso_3166_1: string | null; // country
  vote_average: number; // rating
  vote_count: number; // number of votes
}

export interface TmdbVideos {
  name: string;
  site: string;
  key: string;
}

export interface TMDBTV {
  id: number;
  title: string;
  originalTitle: string;
  posterPath: string;
  firstAirDate: string;
}

export interface SearchResult {
  results: {
    movie?: SearchResultItem[];
    tv?: SearchResultItem[];
  },
  joint: SearchResultItem[];
}

export interface SearchResultItem {
  id: number;
  media_type: "movie" | "tv";
  title: string;
  original_title: string; // drop this if the UI never shows it
  poster_path: string | null;
  release_date: string | null; // release_date for movies, first_air_date for TV
}

export interface TmdbMultiResponse {
  page: number;
  total_pages: number;
  total_results: number;
  results: SearchResultItem[];
}
