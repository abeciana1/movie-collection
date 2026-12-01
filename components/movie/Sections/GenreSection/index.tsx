import ActionImg from "@/public/action.webp"
import AdventureImg from "@/public/adventure.webp"
import AnimationImg from "@/public/animation.webp"
import ComedyImg from "@/public/comedy.webp"
import DocumentaryImg from "@/public/documentary.webp"
import DramaImg from "@/public/drama.webp"
import FantasyImg from "@/public/fantasy.webp"
import HorrorImg from "@/public/horror.webp"
import SciFiImg from "@/public/scifi.webp"
import ThrillerImg from "@/public/thriller.webp"
import FamilyImg from "@/public/family.webp"
import RomanceImg from "@/public/romance.webp"
import MysteryImg from "@/public/mystery.webp"
import WesternImg from "@/public/western.webp"
import WarImg from "@/public/war.webp"
import MusicImg from "@/public/music.webp"
import HistoryImg from "@/public/history.webp"
import CrimeImg from "@/public/crime.webp"
import { GenreCard } from "./GenreCard"
import { genreSection } from "./GenreSection.variants"
import { SectionWrapper } from "@/components/movie/Sections/SectionWrapper"

export const genreImages = [
  { id: 28, name: "Action", image: ActionImg },
  { id: 12, name: "Adventure", image: AdventureImg },
  { id: 16, name: "Animation", image: AnimationImg },
  { id: 35, name: "Comedy", image: ComedyImg },
  { id: 80, name: "Crime", image: CrimeImg },
  { id: 99, name: "Documentary", image: DocumentaryImg },
  { id: 18, name: "Drama", image: DramaImg },
  { id: 10751, name: "Family", image: FamilyImg },
  { id: 14, name: "Fantasy", image: FantasyImg },
  { id: 36, name: "History", image: HistoryImg },
  { id: 27, name: "Horror", image: HorrorImg },
  { id: 10402, name: "Music", image: MusicImg },
  { id: 9648, name: "Mystery", image: MysteryImg },
  { id: 10749, name: "Romance", image: RomanceImg },
  { id: 878, name: "Sci-Fi", image: SciFiImg },
  { id: 53, name: "Thriller", image: ThrillerImg },
  { id: 10752, name: "War", image: WarImg },
  { id: 37, name: "Western", image: WesternImg },
]

export interface GenreSectionProps {
  wrap?: boolean;
}

export const GenreSection = ({
  wrap = false
}: GenreSectionProps) => {
  return (
    <SectionWrapper
      title="Genres"
      description="Browse movies by genre"
      ctaLabel="View all"
      ctaLink="/genres"
      ctaShowArrow
    >
      <section className={genreSection({ wrap })}>
        {genreImages.map(({ id, name, image }, index) => {
          return (
            <GenreCard key={id} name={name} image={image} index={index} offerLazy />
          )
        })}
      </section>
    </SectionWrapper>
  )
}