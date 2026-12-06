import Image from "next/image";
import Link from "next/link";
import { brandPillars, company } from "@/lib/site";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const plates = [
  {
    src: "/scenes/sona-hero-kitchen.jpg",
    alt: "Quiet limestone kitchen with a full-height stone wall and a large island",
  },
  {
    src: "/scenes/sona-project-sourcing.jpg",
    alt: "China project sourcing consultation with materials and drawings",
  },
] as const;

export function BrandPillars() {
  return (
    <section id="pillars" className="scroll-mt-8 border-b border-border/70">
      <div className="mx-auto max-w-6xl px-6 pt-8 pb-4 md:px-10">
        <p className="text-[0.7rem] tracking-[0.28em] text-bronze uppercase">
          Design purpose
        </p>
      </div>
      {brandPillars.map((pillar, index) => {
        const plate = plates[index] ?? plates[0];
        const imageFirst = index % 2 === 0;
        return (
          <article
            key={pillar.id}
            className="grid border-t border-border/70 lg:min-h-[78vh] lg:grid-cols-2"
          >
            <div
              className={cn(
                "relative min-h-[52vh]",
                imageFirst ? "lg:order-1" : "lg:order-2",
              )}
            >
              <Image
                src={plate.src}
                alt={plate.alt}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
            <div
              className={cn(
                "flex flex-col justify-center bg-background px-6 py-16 md:px-14 md:py-20",
                imageFirst ? "lg:order-2" : "lg:order-1",
              )}
            >
              <p className="font-[family-name:var(--font-display)] text-5xl text-bronze">
                0{index + 1}
              </p>
              <h2 className="mt-6 max-w-xl font-[family-name:var(--font-display)] text-4xl leading-tight md:text-5xl">
                {pillar.title}
              </h2>
              <p className="mt-6 max-w-md text-base leading-relaxed text-muted-foreground md:text-lg">
                {pillar.body}
              </p>
            </div>
          </article>
        );
      })}
      <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-4 px-6 py-12 md:px-10">
        <Link
          href="/factory"
          className={cn(
            buttonVariants({ size: "lg" }),
            "h-11 rounded-none bg-primary px-6 text-primary-foreground hover:bg-primary/90",
          )}
        >
          Talk to a materials supplier
        </Link>
        <p className="text-sm text-muted-foreground">{company.legalName}</p>
      </div>
    </section>
  );
}
