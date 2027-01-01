"use client";

import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import { DARK, LIGHT, FALLBACK } from "@/lib/helpers/fg-bg";
import { watchBackdrop } from "./sample";

interface AdaptiveBackdropTextProps {
  children: ReactNode;
}

export const AdaptiveBackdropText = ({
  children,
}: AdaptiveBackdropTextProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const [choice, setChoice] = useState(FALLBACK);

  useEffect(() => {
    if (!ref.current) return;

    return watchBackdrop(ref.current, (next) => {
      setChoice((previous) => {
        if (
          previous.opacity === next.opacity &&
          previous.tone === next.tone
        ) {
          return previous;
        }

        return next;
      });
    });
  }, []);

  const foregroundColor = choice.tone === "light" ? LIGHT : DARK;

  const { r, g, b } = foregroundColor;

  const backgroundColor = `rgba(0, 0, 0, ${choice.opacity})`;

  return (
    <div
      ref={ref}
      className="w-fit max-w-full space-y-3"
      style={{
        color: `rgb(${r}, ${g}, ${b})`,
        backgroundColor,
        boxShadow: choice.opacity
          ? `0 0 22px 8px ${backgroundColor}`
          : "none",
      }}
    >
      {children}
    </div>
  );
};