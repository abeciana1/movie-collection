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
  console.log(tv);
  console.log(movie);
  return (
    <div>
      <Heading
        level={1}
        bold
        fontSize="6xl"
      >Search Results for: <span className="italic">&ldquo;{query}&ldquo;</span></Heading>
      <section className="">
        {tv.length > 0 && (
          <Heading
            level={2}
            bold
            fontSize="4xl"
          >TV Shows</Heading>
        )}
        {movie.length > 0 && (
          <Heading
            level={2}
            bold
            fontSize="4xl"
          >Movies</Heading>
        )}
      </section>
    </div>
  );
}

export default SearchResultsPage;