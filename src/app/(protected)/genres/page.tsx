import type { Metadata } from "next";
import { genreImages } from "@/components/movie/Sections/GenreSection";
import { GenreCard } from "@/components/movie/Sections/GenreSection/GenreCard"
import { genreSection } from "@/components/movie/Sections/GenreSection/GenreSection.variants"

export const metadata: Metadata = {
  title: "Genres",
};

const GenresPage = () => {
  return (
    <section className={genreSection({ wrap: true })}>
      {genreImages.map(({ name, image }, index) => {
        return (
          <GenreCard key={name} name={name} image={image} index={index} offerLazy={false} />
        )
      })}
    </section>
  )
}

export default GenresPage;