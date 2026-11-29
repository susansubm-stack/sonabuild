import Link from "next/link";
import { BrandLogo } from "@/components/brand-logo";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const links = [
  { href: "/#pillars", label: "Pillars" },
  { href: "/kitchen-countertops", label: "Materials" },
  { href: "/factory", label: "China Sourcing" },
  { href: "/#enquiry", label: "Enquiry" },
] as const;

export function SiteHeader() {
  return (
    <header className="absolute inset-x-0 top-0 z-20">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-5 md:px-8">
        <BrandLogo tone="dark" size="sm" />
        <nav className="hidden items-center gap-8 lg:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-[0.7rem] tracking-[0.22em] text-[#ebe8e2]/75 uppercase transition-colors hover:text-[#ebe8e2]"
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <Link
          href="/#enquiry"
          className={cn(
            buttonVariants({ size: "sm" }),
            "h-9 rounded-none border border-[#ebe8e2]/35 bg-transparent px-4 text-[0.7rem] tracking-[0.16em] text-[#ebe8e2] uppercase hover:bg-[#ebe8e2]/10",
          )}
        >
          Project brief
        </Link>
      </div>
    </header>
  );
}
