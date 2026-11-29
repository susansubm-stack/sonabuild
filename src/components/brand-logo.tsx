import Link from "next/link";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

type BrandLogoProps = {
  tone?: "light" | "dark";
  size?: "sm" | "md" | "lg" | "hero";
  withFormal?: boolean;
  className?: string;
};

const sizeClass = {
  sm: {
    text: "text-lg tracking-[0.16em] md:text-xl",
  },
  md: {
    text: "text-2xl tracking-[0.14em]",
  },
  lg: {
    text: "text-4xl tracking-[0.12em]",
  },
  hero: {
    text: "text-4xl tracking-[0.12em] sm:text-5xl md:text-6xl lg:text-7xl",
  },
} as const;

export function BrandLogo({
  tone = "light",
  size = "md",
  withFormal = false,
  className,
}: BrandLogoProps) {
  const dim = sizeClass[size];

  return (
    <Link href="/" className={cn("inline-flex flex-col items-start", className)}>
      <span
        className={cn(
          "font-[family-name:var(--font-display)] font-medium uppercase",
          tone === "dark" ? "text-mist" : "text-ink",
          dim.text,
        )}
      >
        {site.name}
      </span>
      {withFormal ? (
        <span
          className={cn(
            "mt-1 text-[0.65rem] tracking-[0.18em] uppercase",
            tone === "dark" ? "text-mist/65" : "text-muted-foreground",
          )}
        >
          {site.formalName}
        </span>
      ) : null}
    </Link>
  );
}
