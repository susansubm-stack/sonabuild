import { condensedCopy } from "@/lib/site";

export function CompanyNote() {
  return (
    <section className="border-b border-border/70 py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <p className="text-sm tracking-[0.18em] text-bronze uppercase">
          Company
        </p>
        <h2 className="mt-3 max-w-3xl text-3xl leading-tight md:text-5xl">
          {condensedCopy.companyQuestion}
        </h2>
        <p className="mt-4 max-w-2xl text-muted-foreground md:text-lg">
          {condensedCopy.companyAnswer}
        </p>
      </div>
    </section>
  );
}
