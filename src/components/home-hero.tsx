import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/site";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const homeLooks = [
  {
    id: "split",
    label: "方案一",
    name: "左右分栏",
  },
  {
    id: "photo",
    label: "方案二",
    name: "大幅照片",
  },
  {
    id: "space",
    label: "方案三",
    name: "照片与留白",
  },
] as const;

export type HomeLook = (typeof homeLooks)[number]["id"];

export function parseHomeLook(value: string | string[] | undefined): HomeLook {
  const id = Array.isArray(value) ? value[0] : value;
  if (id === "photo" || id === "space" || id === "split") return id;
  return "split";
}

export function homeLookHref(look: HomeLook, hash = "") {
  const query = look === "split" ? "/" : `/?look=${look}`;
  return `${query}${hash}`;
}

function HeroActions() {
  return (
    <div className="mt-10 flex flex-wrap gap-3">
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
  );
}

function HeroCopy({
  titleClass,
}: {
  titleClass: string;
}) {
  return (
    <>
      <p className="text-[0.7rem] tracking-[0.28em] text-bronze uppercase">
        {site.formalName}
        <span className="mx-2 text-bronze/40">·</span>
        {site.taglineSecondary}
      </p>
      <h1
        className={cn(
          "mt-6 max-w-3xl font-[family-name:var(--font-display)] leading-[1.05] font-normal tracking-tight text-foreground",
          titleClass,
        )}
      >
        Whole-House Building Materials &amp; Project Solutions
      </h1>
      <p className="mt-6 max-w-xl text-base leading-relaxed text-foreground/80 md:text-lg">
        FOSHAN CIJI TECHNOLOGY CO., LTD sources and delivers coordinated
        materials from China so your residential or development project moves
        with one accountable partner.
      </p>
      <HeroActions />
    </>
  );
}

export function LookSwitcher({ look }: { look: HomeLook }) {
  return (
    <div className="border-b border-border/60 bg-background">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-6 gap-y-2 px-5 py-3 md:px-8">
        <p className="text-[0.65rem] tracking-[0.2em] text-muted-foreground uppercase">
          三套首页
        </p>
        <div className="flex flex-wrap gap-2">
          {homeLooks.map((item) => {
            const active = item.id === look;
            return (
              <Link
                key={item.id}
                href={homeLookHref(item.id)}
                className={cn(
                  "rounded-sm px-3 py-1.5 text-sm transition-colors",
                  active
                    ? "bg-primary text-primary-foreground"
                    : "text-foreground/75 hover:bg-mist hover:text-foreground",
                )}
                aria-current={active ? "page" : undefined}
              >
                {item.label}
                <span className="ml-2 text-[0.7rem] tracking-wide opacity-80">
                  {item.name}
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}

const kitchenAlt =
  "Pinterest Kitchen Design — custom cabinets, stone island, windows and doors";

export function HomeHero({ look }: { look: HomeLook }) {
  if (look === "photo") {
    return (
      <section className="relative min-h-[calc(100svh-7.5rem)] overflow-hidden bg-stone">
        <Image
          src="/scenes/pin-kitchen-design.jpg"
          alt={kitchenAlt}
          fill
          priority
          className="object-cover object-[center_42%]"
          sizes="100vw"
        />
        <div className="relative flex min-h-[calc(100svh-7.5rem)] items-end p-5 md:p-12 lg:p-16">
          <div className="w-full max-w-2xl bg-mist px-7 py-10 md:px-12 md:py-14">
            <HeroCopy titleClass="text-4xl sm:text-5xl lg:text-6xl" />
          </div>
        </div>
      </section>
    );
  }

  if (look === "space") {
    return (
      <section className="bg-background">
        <div className="relative h-[58vh] min-h-[420px] md:h-[70vh]">
          <Image
            src="/scenes/pin-kitchen-design.jpg"
            alt={kitchenAlt}
            fill
            priority
            className="object-cover object-[center_40%]"
            sizes="100vw"
          />
        </div>
        <div className="mx-auto max-w-5xl px-6 py-20 md:px-8 md:py-28">
          <HeroCopy titleClass="text-5xl sm:text-6xl lg:text-7xl" />
        </div>
      </section>
    );
  }

  return (
    <section className="grid min-h-[calc(100svh-7.5rem)] bg-background lg:grid-cols-2">
      <div className="flex flex-col justify-center px-6 py-16 md:px-12 lg:px-16">
        <HeroCopy titleClass="text-4xl sm:text-5xl lg:text-[3.5rem]" />
      </div>
      <div className="relative min-h-[48vh] lg:min-h-full">
        <Image
          src="/scenes/pin-kitchen-design.jpg"
          alt={kitchenAlt}
          fill
          priority
          className="object-cover object-[center_42%]"
          sizes="(max-width: 1024px) 100vw, 50vw"
        />
      </div>
    </section>
  );
}
