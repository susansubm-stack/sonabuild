import Image from "next/image";
import { site } from "@/lib/site";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function HomeHero() {
  return (
    <section>
      <figure>
        <div className="relative h-[78vh] min-h-[560px]">
          <Image
            src="/scenes/sona-estate-dusk.jpg"
            alt="Limestone residence at dusk, with a lit entry court and stone steps"
            fill
            priority
            className="object-cover object-[center_60%]"
            sizes="100vw"
          />
        </div>
        <figcaption className="flex flex-wrap items-center justify-between gap-3 border-b border-border/70 px-6 py-4 text-[0.7rem] tracking-[0.18em] text-muted-foreground uppercase md:px-10">
          <span>Private residence</span>
          <span>Stone, millwork, and glazing</span>
        </figcaption>
      </figure>

      <div className="mx-auto max-w-4xl px-6 py-24 text-center md:py-32">
        <p className="text-[0.7rem] tracking-[0.32em] text-bronze uppercase">
          {site.formalName}
        </p>
        <h1 className="mt-6 font-[family-name:var(--font-display)] text-5xl leading-[1.05] font-normal tracking-tight text-foreground sm:text-6xl lg:text-7xl">
          Whole-House Building Materials &amp; Project Solutions
        </h1>
        <p className="mx-auto mt-8 max-w-2xl text-base leading-relaxed text-foreground/80 md:text-lg">
          <span className="text-foreground">{site.taglineSecondary}.</span>{" "}
          FOSHAN CIJI TECHNOLOGY CO., LTD sources and delivers coordinated
          materials from China so a residential or development project moves
          with one accountable partner.
        </p>
        <div className="mt-12 flex flex-wrap items-center justify-center gap-3">
          <a
            href="#enquiry"
            className={cn(
              buttonVariants({ size: "lg" }),
              "h-12 rounded-none bg-primary px-8 text-primary-foreground hover:bg-primary/90",
            )}
          >
            Start a project brief
          </a>
          <a
            href="#pillars"
            className={cn(
              buttonVariants({ variant: "outline", size: "lg" }),
              "h-12 rounded-none border-foreground/25 bg-transparent px-8 text-foreground hover:bg-foreground/5",
            )}
          >
            Our dual pillars
          </a>
        </div>
      </div>
    </section>
  );
}
