import Link from "next/link";
import { BrandLogo } from "@/components/brand-logo";
import { company, seoPages, site } from "@/lib/site";

export function SiteFooter() {
  const explorePages = seoPages.filter((page) => page.slug !== "factory");

  return (
    <footer className="border-t border-border/60 bg-background py-12">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 md:grid-cols-[1.2fr_1fr] md:px-8">
        <div>
          <BrandLogo tone="light" size="md" withFormal />
          <p className="mt-3 text-sm tracking-[0.12em] text-bronze uppercase">
            {site.tagline}
          </p>
          <p className="mt-2 text-sm tracking-[0.12em] text-muted-foreground uppercase">
            {site.taglineSecondary}
          </p>
          <p className="mt-4 max-w-md text-sm text-muted-foreground">
            Coordinated whole-house materials and China project sourcing —
            stone programs for kitchens, baths, living spaces, and exteriors.
          </p>
          <p className="mt-4 text-xs text-muted-foreground">
            中文：{site.nameZh} / {site.nameZhAlt} · {site.taglineZh} ·{" "}
            {site.taglineSecondaryZh}
          </p>
          <p className="mt-6 text-xs leading-relaxed text-muted-foreground">
            Operated by{" "}
            <span className="text-foreground">{company.legalName}</span>
          </p>
          <p className="mt-2 text-xs text-muted-foreground">
            <Link
              href="/factory"
              className="underline decoration-border underline-offset-4 hover:text-bronze"
            >
              China Project Sourcing
            </Link>{" "}
            ·{" "}
            <a
              href={`mailto:${site.email}`}
              className="underline decoration-border underline-offset-4 hover:text-bronze"
            >
              {site.email}
            </a>
          </p>
        </div>
        <div>
          <p className="text-sm tracking-[0.14em] text-bronze uppercase">
            Explore
          </p>
          <ul className="mt-4 grid gap-2 text-sm sm:grid-cols-2">
            <li>
              <Link
                href="/#pillars"
                className="text-foreground/80 transition-colors hover:text-bronze"
              >
                Dual pillars
              </Link>
            </li>
            {explorePages.map((page) => (
              <li key={page.slug}>
                <Link
                  href={`/${page.slug}`}
                  className="text-foreground/80 transition-colors hover:text-bronze"
                >
                  {page.title}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href="/#enquiry"
                className="text-foreground/80 transition-colors hover:text-bronze"
              >
                Project enquiry
              </Link>
            </li>
          </ul>
        </div>
      </div>
      <div className="mx-auto mt-10 max-w-6xl px-5 md:px-8">
        <p className="text-sm text-muted-foreground">
          © 2026 {company.legalName}. {site.formalName} ({site.name}) ·{" "}
          {site.formalNameAlt}.
        </p>
      </div>
    </footer>
  );
}
