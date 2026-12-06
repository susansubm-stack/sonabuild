import Link from "next/link";
import { BrandLogo } from "@/components/brand-logo";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const links = [
  { href: "/#services", label: "What we do" },
  { href: "/kitchen-countertops", label: "Materials" },
  { href: "/factory", label: "China Sourcing" },
  { href: "/#enquiry", label: "Enquiry" },
] as const;

export function PageHeader() {
  return (
    <header className="border-b border-border/60 bg-mist/90 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 md:px-8">
        <BrandLogo tone="light" size="sm" />
        <nav className="hidden items-center gap-7 lg:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-[0.7rem] tracking-[0.2em] text-muted-foreground uppercase transition-colors hover:text-ink"
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <Link
          href="/#enquiry"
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
