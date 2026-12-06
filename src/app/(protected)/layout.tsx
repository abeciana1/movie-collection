import HeaderBar from "@/components/movie/Navigation/HeaderBar";
import type { Metadata } from "next";
import { ThemeProvider } from "@/components/ui/ThemeProvider";
import { SidebarNavigation } from "@/components/movie/SidebarNavigation";
import { MobileNavigation } from "@/components/movie/MobileNavigation";
import { SidebarNavigationLoading } from "@/components/movie/SidebarNavigation/SidebarNavigation.loading";
import { Suspense } from "react"
import { MobileNavigationLoading } from "@/components/movie/MobileNavigation/MobileNavigation.loading";

export const metadata: Metadata = {
  title: "Reelhouse",
};

export default function ProtectedLayout({ children, fullWidth }: LayoutProps<"/">) {
  return (
    <ThemeProvider>
      <HeaderBar />
      <div className="pb-20 lg:pb-0">
        <div className="flex gap-6">
          <Suspense fallback={<SidebarNavigationLoading />}>
            <SidebarNavigation/>
          </Suspense>
          <main className="min-w-0 flex-1">
            <div className="mx-auto w-full max-w-wide px-4 md:px-5 lg:pl-0 lg:pr-5">
              {children}
            </div>
          </main>
        </div>
        <div className="mx-auto w-full max-w-wide px-4 md:px-5 lg:pr-5">
          {fullWidth}
        </div>
      </div>
      <Suspense fallback={<MobileNavigationLoading />}>
        <MobileNavigation />
      </Suspense>
    </ThemeProvider>
  );
}
