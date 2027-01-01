import { cn } from "@/lib/utils";
import { backdropGradient } from "../BackdropHeader/contrast/sample";

interface BackdropOverlayProps {
  className?: string;
}

export const BackdropOverlay = ({
  className,
}: BackdropOverlayProps) => {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute inset-0",
        className,
      )}
      style={{
        background: backdropGradient,
      }}
      // style={{
      //   background: `
      //     linear-gradient(
      //       to right,
      //       rgba(0, 0, 0, 0.7) 0%,
      //       rgba(0, 0, 0, 0.5) 35%,
      //       rgba(0, 0, 0, 0.15) 65%,
      //       transparent 100%
      //     ),
      //     linear-gradient(
      //       to top,
      //       rgba(0, 0, 0, 0.65) 0%,
      //       rgba(0, 0, 0, 0.1) 50%,
      //       transparent 100%
      //     )
      //   `,
      // }}
    />
  );
};