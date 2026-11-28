import { Heading } from "@/components/ui/Heading";

interface SearchResultsPageProps {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}

const SearchResultsPage = async ({
  searchParams,
}: SearchResultsPageProps) => {
  const { query } = await searchParams;
  return (
    <div>
      <Heading
        level={1}
        bold
        fontSize="6xl"
      >Search Results for: <span className="italic">&ldquo;{query}&ldquo;</span></Heading>
    </div>
  );
}

export default SearchResultsPage;