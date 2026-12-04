import { Skeleton } from "@/components/ui/skeleton"
import { cn } from "@/lib/utils"
import {
  sidebarNavigation,
  sidebarNavigationAsideContainer,
} from "./SidebarNavigation.variants"

export const SidebarNavigationLoading = () => {
  return (
    <aside className={cn(sidebarNavigationAsideContainer, "shrink-0 ml-5")}>
      <div className={cn(sidebarNavigation, "flex flex-col")}>
        <Skeleton className="h-72 w-full" />
      </div>
    </aside>
  )
}
