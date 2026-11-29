import Image from "next/image";
import Link from "next/link";
import { mansionApplications, quartziteSlabs } from "@/lib/site";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function QuartziteGallery({
  compact = false,
}: {
  compact?: boolean;
}) {
  const items = compact ? quartziteSlabs.slice(0, 6) : quartziteSlabs;

  return (
    <section
      id="quartzite"
      className="scroll-mt-8 border-y border-border/70 bg-mist/50 py-20 md:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <p className="text-sm tracking-[0.18em] text-bronze uppercase">
          Quartzite collection
        </p>
        <h2 className="mt-3 max-w-3xl text-3xl leading-tight md:text-5xl">
          Distinct looks for kitchens, baths, and living packages — no repeated stock.
        </h2>
        <p className="mt-4 max-w-2xl text-muted-foreground md:text-lg">
          Taj Mahal, Super White, Cristallo, and more — shown in greige,
          graphite rooms. Final slabs are confirmed by photo before cutting.
        </p>

        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((stone) => (
            <article key={stone.name} className="group">
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={stone.image}
                  alt={stone.alt}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
              </div>
              <h3 className="mt-4 text-xl md:text-2xl">{stone.name}</h3>
              <p className="mt-1 text-sm text-bronze">{stone.finish}</p>
              <p className="mt-2 text-sm text-muted-foreground">{stone.look}</p>
              <p className="mt-2 text-sm">
                <span className="text-muted-foreground">Best for: </span>
                {stone.bestFor}
              </p>
            </article>
          ))}
        </div>

        {compact ? (
          <div className="mt-10">
            <Link
              href="/quartzite-slabs"
              className={cn(buttonVariants({ size: "lg" }), "h-11 px-6")}
            >
              View full quartzite catalog
            </Link>
          </div>
        ) : (
          <div className="mt-10">
            <Link
              href="/#enquiry"
              className={cn(buttonVariants({ size: "lg" }), "h-11 px-6")}
            >
              Request quartzite slab options
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}

export function MansionApplicationsGallery({
  compact = false,
}: {
  compact?: boolean;
}) {
  const items = compact ? mansionApplications.slice(0, 4) : mansionApplications;

  return (
    <section
      id="estate"
      className="scroll-mt-8 py-20 md:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <p className="text-sm tracking-[0.18em] text-bronze uppercase">
          Estate & villa rooms
        </p>
        <h2 className="mt-3 max-w-3xl text-3xl leading-tight md:text-5xl">
          Whole-house packages from arrival to courtyard — each scene unique.
        </h2>
        <p className="mt-4 max-w-2xl text-muted-foreground md:text-lg">
          Project solutions packages: arrival floors, floating stairs,
          greige islands, primary spas, fireplaces, and outdoor terraces.
        </p>

        <div className="mt-12 grid gap-10 md:grid-cols-2">
          {items.map((app) => (
            <article key={app.name} className="group">
              <div className="relative aspect-[16/10] overflow-hidden">
                <Image
                  src={app.image}
                  alt={app.alt}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>
              <div className="mt-4 flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-2xl md:text-3xl">{app.name}</h3>
                <p className="text-sm text-bronze">{app.stone}</p>
              </div>
              <p className="mt-2 max-w-xl text-muted-foreground">{app.blurb}</p>
            </article>
          ))}
        </div>

        {compact ? (
          <div className="mt-10">
            <Link
              href="/luxury-estate-stone"
              className={cn(buttonVariants({ size: "lg" }), "h-11 px-6")}
            >
              Explore estate applications
            </Link>
          </div>
        ) : (
          <div className="mt-10">
            <Link
              href="/#enquiry"
              className={cn(buttonVariants({ size: "lg" }), "h-11 px-6")}
            >
              Plan a whole-home stone package
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
