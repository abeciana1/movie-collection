import { Heading } from "@/components/ui/Heading";
import { searchTMDB } from "@/lib/tmdb/search"

interface SearchResultsPageProps {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}

const SearchResultsPage = async ({
  searchParams,
}: SearchResultsPageProps) => {
  const { query } = await searchParams;
  const { results } = await searchTMDB(query as string);
  const { tv = [], movie = []} = Object.groupBy(results, (result) => result.media_type === "tv" ? "tv" : "movie");
  console.log({tv});
  console.log({movie});
  return (
    <div>
      <Heading
        level={1}
      >Search Results for: <span className="italic">&ldquo;{query}&ldquo;</span></Heading>
      <section className="flex flex-col gap-6 mt-6">
        {tv.length > 0 && (
          <Heading
            level={2}
            fontSize="4xl"
          >TV Shows</Heading>
        )}
        {movie.length > 0 && (
          <Heading
            level={2}
            fontSize="4xl"
          >Movies</Heading>
        )}
        {tv.length === 0 && movie.length === 0 && (
          <Heading level={2} fontSize="4xl">No results found for &ldquo;{query}&rdquo;.</Heading>
        )}
      </section>
    </div>
  );
}

export default SearchResultsPage;