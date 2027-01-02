import { Heading } from "@/components/ui/Heading";

interface MediaOverviewProps {
  overview: string
}

export const MediaOverview = ({ overview }: MediaOverviewProps) => {
  return (
    <div className="mt-5">
      <Heading level={2}>Overview</Heading>
      <p className="mt-2 text-lg">{overview}</p>
    </div>
  )
}