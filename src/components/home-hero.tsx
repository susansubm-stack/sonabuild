import Image from "next/image";
import { BrandLogo } from "@/components/brand-logo";
import { site } from "@/lib/site";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function HomeHero() {
  return (
    <section className="relative min-h-[100svh] overflow-hidden bg-[#2e2c29] text-mist">
      <Image
        src="/scenes/pin-kitchen-design.jpg"
        alt="Pinterest Kitchen Design — custom cabinets, stone island, windows and doors"
        fill
        priority
        className="animate-ken object-cover object-[center_42%] brightness-[0.88] contrast-[1.04] saturate-[0.92]"
        sizes="100vw"
      />

      <div className="absolute inset-0 bg-gradient-to-r from-[#1c1b19]/92 via-[#1c1b19]/55 to-[#1c1b19]/15" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#1c1b19]/70 via-transparent to-[#1c1b19]/35" />
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.22] mix-blend-soft-light"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.55'/%3E%3C/svg%3E\")",
        }}
      />

      <div className="relative mx-auto flex min-h-[100svh] max-w-6xl flex-col justify-end px-5 pb-16 pt-28 md:justify-center md:pb-24 md:pt-32 md:px-8">
        <div className="max-w-3xl">
          <div className="animate-rise">
            <BrandLogo tone="dark" size="hero" />
          </div>

          <p className="animate-rise mt-6 text-[0.65rem] tracking-[0.28em] text-[#cfc9c0] uppercase md:text-[0.7rem]">
            {site.formalName}
            <span className="mx-2 text-[#cfc9c0]/35">·</span>
            {site.taglineZh}
          </p>

          <span className="animate-draw mt-6 block h-px w-20 origin-left bg-[#cfc9c0]/70" />

          <h1 className="animate-rise-delay-1 mt-8 max-w-3xl font-[family-name:var(--font-display)] text-3xl leading-[1.15] font-normal tracking-tight text-[#f3f0ea] sm:text-4xl md:text-5xl lg:text-[3.25rem]">
            Whole-House Building Materials
            <br className="hidden sm:block" />
            &amp; Project Solutions
          </h1>

          <p className="animate-rise-delay-2 mt-5 max-w-xl text-base leading-relaxed font-light text-[#ebe8e2]/78 md:text-lg">
            <span className="text-[#f3f0ea]">{site.taglineSecondary}</span>
            {" — "}
            FOSHAN CIJI TECHNOLOGY CO., LTD sources and delivers coordinated
            materials from China so your residential or development project
            moves with one accountable partner.
          </p>

          <div className="animate-rise-delay-3 mt-10 flex flex-wrap gap-3">
            <a
              href="#enquiry"
              className={cn(
                buttonVariants({ size: "lg" }),
                "h-12 rounded-none bg-[#ebe8e2] px-8 text-[#1c1b19] hover:bg-[#ebe8e2]/90",
              )}
            >
              Start a project brief
            </a>
            <a
              href="#pillars"
              className={cn(
                buttonVariants({ variant: "outline", size: "lg" }),
                "h-12 rounded-none border-[#ebe8e2]/35 bg-transparent px-8 text-[#ebe8e2] hover:bg-[#ebe8e2]/8",
              )}
            >
              Our dual pillars
            </a>
          </div>
        </div>

        <p className="animate-rise-delay-3 mt-16 hidden text-[0.65rem] tracking-[0.28em] text-[#ebe8e2]/40 uppercase md:block">
          Scroll
        </p>
      </div>
    </section>
  );
}
