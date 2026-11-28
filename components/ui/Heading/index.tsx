import { cn } from "@/lib/utils";
import { headingVariants } from "./Heading.variants";
import type { JSX, ReactNode } from "react";
import type { VariantProps } from "class-variance-authority";
import { variantProps } from "motion/react";

type HeadingLevel = 1 | 2 | 3 | 4 | 5 | 6;

interface HeadingProps extends VariantProps<typeof headingVariants> {
  children: ReactNode;
  className?: string;
  level?: HeadingLevel;
}

const levelDefaults: Record<HeadingLevel, VariantProps<typeof headingVariants>> = {
  1: {
    bold: true,
    fontSize: "6xl"
  },
  2: {
    bold: true,
    fontSize: "5xl"
  },
  3: {
    bold: true,
    fontSize: "4xl"
  },
  4: {
    bold: true,
    fontSize: "3xl"
  },
  5: {
    bold: true,
    fontSize: "2xl"
  },
  6: {
    bold: true,
    fontSize: "xl"
  }
}

export const Heading = ({
  children,
  className,
  level = 1,
  ...variantProps
}: HeadingProps) => {
  const HeadingTag = `h${level}` as keyof JSX.IntrinsicElements;
  return (
    <HeadingTag className={cn(headingVariants({ ...levelDefaults[level], ...variantProps}), className)}>
      {children}
    </HeadingTag>
  );
};
