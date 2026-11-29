import Link from "next/link";
import { brandPillars, company } from "@/lib/site";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function BrandPillars() {
  return (
    <section
      id="pillars"
      className="scroll-mt-8 border-b border-border/70 bg-graphite py-20 text-mist md:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <p className="text-sm tracking-[0.18em] text-[#cfc9c0] uppercase">
          Design purpose
        </p>
        <h2 className="mt-3 max-w-3xl font-[family-name:var(--font-display)] text-3xl leading-tight md:text-5xl">
          Built for Home Building Materials and China sourcing RFQs.
        </h2>
        <p className="mt-4 max-w-2xl text-mist/65 md:text-lg">
          Whole House Customization for Dream Home and Modern Villa projects,
          with a China Building Materials Supplier behind every enquiry.
        </p>

        <div className="mt-14 grid gap-10 md:grid-cols-2 md:gap-14">
          {brandPillars.map((pillar, index) => (
            <article key={pillar.id}>
              <p className="font-[family-name:var(--font-display)] text-4xl text-[#cfc9c0]/50">
                0{index + 1}
              </p>
              <h3 className="mt-4 text-2xl leading-snug md:text-3xl">
                {pillar.title}
              </h3>
              <p className="mt-2 text-xs tracking-[0.16em] text-[#cfc9c0]/70 uppercase">
                {pillar.titleZh}
              </p>
              <p className="mt-4 max-w-md text-mist/70 leading-relaxed">
                {pillar.body}
              </p>
            </article>
          ))}
        </div>

        <div className="mt-12 flex flex-wrap items-center gap-4">
          <Link
            href="/factory"
            className={cn(
              buttonVariants({ size: "lg" }),
              "h-11 rounded-none bg-[#ebe8e2] px-6 text-[#1c1b19] hover:bg-[#ebe8e2]/90",
            )}
          >
            Talk to a materials supplier
          </Link>
          <p className="text-sm text-mist/50">{company.legalName}</p>
        </div>
      </div>
    </section>
  );
}
