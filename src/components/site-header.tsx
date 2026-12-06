import Link from "next/link";
import { BrandLogo } from "@/components/brand-logo";
import { homeLookHref, type HomeLook } from "@/components/home-hero";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const links = [
  { href: "/#pillars", label: "Pillars" },
  { href: "/kitchen-countertops", label: "Materials" },
  { href: "/factory", label: "China Sourcing" },
  { href: "/#enquiry", label: "Enquiry" },
] as const;

export function SiteHeader({ look = "split" }: { look?: HomeLook }) {
  return (
    <header className="sticky top-0 z-30 border-b border-border/60 bg-mist/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 md:px-8">
        <BrandLogo tone="light" size="sm" />
        <nav className="hidden items-center gap-8 lg:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href.startsWith("/#") ? homeLookHref(look, link.href.slice(1)) : link.href}
              className="text-[0.7rem] tracking-[0.22em] text-foreground/75 uppercase transition-colors hover:text-foreground"
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <Link
          href={homeLookHref(look, "#enquiry")}
          className={cn(
            buttonVariants({ size: "sm" }),
            "h-9 rounded-none border border-foreground/25 bg-transparent px-4 text-[0.7rem] tracking-[0.16em] text-foreground uppercase hover:bg-foreground/5",
          )}
        >
          Project brief
        </Link>
      </div>
    </header>
  );
}
