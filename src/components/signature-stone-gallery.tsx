import Image from "next/image";
import Link from "next/link";
import { signatureApplications } from "@/lib/site";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function SignatureStoneGallery({
  compact = false,
}: {
  compact?: boolean;
}) {
  const items = compact
    ? signatureApplications.slice(0, 6)
    : signatureApplications;

  return (
    <section
      id="signature-stone"
      className="scroll-mt-8 border-y border-border/70 bg-mist/40 py-20 md:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <p className="text-sm tracking-[0.18em] text-bronze uppercase">
          Pinterest-ready rooms · project packages
        </p>
        <h2 className="mt-3 max-w-3xl text-3xl leading-tight md:text-5xl">
          Villa kitchens, baths, and living rooms clients save — and we fabricate.
        </h2>
        <p className="mt-4 max-w-2xl text-muted-foreground md:text-lg">
          Whole-house building materials scenes for social boards and China
          sourcing packages: cabinets, stone, baths, and outdoor living.
        </p>

        <div className="mt-12 grid gap-10 md:grid-cols-2">
          {items.map((scene) => (
            <article key={scene.name} className="group">
              <div className="relative aspect-[16/10] overflow-hidden">
                <Image
                  src={scene.image}
                  alt={scene.alt}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>
              <div className="mt-4 flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-2xl md:text-3xl">{scene.name}</h3>
                <p className="text-sm text-bronze">{scene.stone}</p>
              </div>
              <p className="mt-1 text-xs tracking-[0.12em] text-muted-foreground uppercase">
                {scene.trend} · {scene.nameZh}
              </p>
              <p className="mt-2 max-w-xl text-muted-foreground">
                {scene.blurb}
              </p>
              {!compact ? (
                <p className="mt-2 text-sm text-foreground/80">{scene.details}</p>
              ) : null}
            </article>
          ))}
        </div>

        <div className="mt-10">
          <Link
            href={compact ? "/signature-stone" : "/#enquiry"}
            className={cn(buttonVariants({ size: "lg" }), "h-11 px-6")}
          >
            {compact
              ? "View all signature scenes"
              : "Request a scene material proposal"}
          </Link>
        </div>
      </div>
    </section>
  );
}
