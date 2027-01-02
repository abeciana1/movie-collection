"use client"
import { Button } from "@/components/ui/Button";
import { Bookmark, CircleCheck, Database } from "lucide-react"

const userWidgetButton = "rounded-3xl! px-4 py-2 text-lg"

export const UserWidget = () => {

  const handleWatchlistClick = () => {
    console.log("Watchlist button clicked");
  }

  const handleWatchedClick = () => {
    console.log("Watched button clicked");
  }

  const handleOwnedClick = () => {
    console.log("Owned button clicked");
  }

  return (
    <section className="flex flex-wrap gap-5 pt-5">
      <Button variant="ghost" className={userWidgetButton} onClick={handleWatchlistClick}>
        <Bookmark />
        Watchlist
      </Button>
      <Button variant="ghost" className={userWidgetButton} onClick={handleWatchedClick}>
        <CircleCheck />
        Watched &middot; 0
      </Button>
      <Button variant="ghost" className={userWidgetButton} onClick={handleOwnedClick}>
        <Database />
        Owned &middot; 0
      </Button>
    </section>
  )
}