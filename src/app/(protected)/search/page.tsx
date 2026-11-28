import { Heading } from "@/components/ui/Heading";
import { searchTMDB } from "@/lib/tmdb/search";
import { MovieCardGrid } from "@/components/movie/Sections/MovieCardGrid";
import { PageMovieCard } from "@/components/movie/Search/PageMovieCard";
import type { Metadata } from "next"

type Prop = {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}

export const generateMetadata = async ({ searchParams }: Prop): Promise<Metadata> => {
  const { query } = await searchParams;
  return {
    title: `Search Results for: ${query}`,
  };
};

interface SearchResultsPageProps {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}

const SearchResultsPage = async ({ searchParams }: SearchResultsPageProps) => {
  const { query } = await searchParams;
  const { results } = await searchTMDB(query as string);
  const { tv = [], movie = [] } = Object.groupBy(results, (result) =>
    result.media_type === "tv" ? "tv" : "movie",
  );
  return (
    <div>
      <Heading level={1}>
        Search Results for:{" "}
        <span className="italic">&ldquo;{query}&ldquo;</span>
      </Heading>
      <section className="flex flex-col gap-6 mt-6">
        {tv.length > 0 && (
          <>
            <Heading level={2} fontSize="4xl">
              TV Shows
            </Heading>
            <MovieCardGrid>
              {tv.map((tv, index) => (
                <PageMovieCard index={index} key={tv.id} {...tv} />
              ))}
            </MovieCardGrid>
          </>
        )}
        {movie.length > 0 && (
          <>
            <Heading level={2} fontSize="4xl">
              Movies
            </Heading>
            <MovieCardGrid>
              {movie.map((movie, index) => (
                <PageMovieCard index={index} key={movie.id} {...movie} />
              ))}
            </MovieCardGrid>
          </>
        )}
        {tv.length === 0 && movie.length === 0 && (
          <Heading level={2} fontSize="4xl">
            No results found for &ldquo;{query}&rdquo;.
          </Heading>
        )}
      </section>
    </div>
  );
};

export default SearchResultsPage;
