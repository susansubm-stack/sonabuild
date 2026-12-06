import Link from "next/link";
import { BrandLogo } from "@/components/brand-logo";
import { collections, company, site } from "@/lib/site";

const links = [
  { href: "/#services", label: "What we do" },
  ...collections.map((item) => ({ href: item.href, label: item.title })),
  { href: "/factory", label: "China sourcing" },
  { href: "/#enquiry", label: "Enquiry" },
] as const;

export function SiteFooter() {
  return (
    <footer className="border-t border-border/60 bg-background py-12">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 md:grid-cols-[1.2fr_1fr] md:px-8">
        <div>
          <BrandLogo tone="light" size="md" />
          <p className="mt-4 text-sm text-foreground">{company.legalName}</p>
          <p className="mt-3 text-sm">
            <a
              href={`mailto:${site.email}`}
              className="text-foreground/80 underline decoration-border underline-offset-4 hover:text-bronze"
            >
              {site.email}
            </a>
          </p>
          <p className="mt-1 text-sm">
            <a
              href={`tel:${site.phoneTel}`}
              className="text-foreground/80 underline decoration-border underline-offset-4 hover:text-bronze"
            >
              {site.phoneDisplay}
            </a>
          </p>
        </div>
        <div>
          <p className="text-sm tracking-[0.14em] text-bronze uppercase">
            Rooms
          </p>
          <ul className="mt-4 grid gap-2 text-sm sm:grid-cols-2">
            {links.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-foreground/80 transition-colors hover:text-bronze"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="mx-auto mt-10 max-w-6xl px-5 md:px-8">
        <p className="text-sm text-muted-foreground">
          © 2026 {company.legalName}
        </p>
      </div>
    </footer>
  );
}
