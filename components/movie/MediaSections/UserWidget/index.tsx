"use client"
import { Button } from "@/components/ui/Button";
import { Bookmark } from "lucide-react"

export const UserWidget = () => {

  const handleWatchlistClick = () => {
    console.log("Watchlist button clicked");
  }

  return (
    <section>
      <Button onClick={handleWatchlistClick}>
        <Bookmark />
        Watchlist
      </Button>
    </section>
  )
}