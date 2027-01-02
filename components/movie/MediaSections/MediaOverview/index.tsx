import { Heading } from "@/components/ui/Heading";

interface MediaOverviewProps {
  overview: string
}

export const MediaOverview = ({ overview }: MediaOverviewProps) => {
  return (
    <section className="relative flex flex-col gap-2">
      <Heading level={2}>Overview</Heading>
      <p className="mt-2 text-xl">{overview}</p>
    </section>
  )
}