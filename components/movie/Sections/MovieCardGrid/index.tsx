import { movieCardGridVariants } from "./MovieCardGrid.variants";

interface MovieCardGridProps {
  children: React.ReactNode;
}

export const MovieCardGrid = ({ children }: MovieCardGridProps) => {
  return (
    <section className={movieCardGridVariants}>{children}</section>
  )
}