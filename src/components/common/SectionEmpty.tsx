import { UtensilsCrossed } from "lucide-react";

type SectionEmptyProps = {
  title: string;
  description?: string;
};

export function SectionEmpty({
  title,
  description = "There's nothing here yet.",
}: SectionEmptyProps) {
  return (
    <section className="space-y-6 py-8">
      <h2 className="text-xl font-semibold md:text-2xl">
        {title}
      </h2>

      <div
        className="flex min-h-56 flex-col items-center
                   justify-center gap-4 rounded-xl
                   border border-dashed bg-muted/20
                   px-6 py-8 text-center"
      >
        <div className="flex size-12 items-center justify-center
                        rounded-full bg-orange-500/10">
          <UtensilsCrossed
            className="size-6 text-orange-500"
            aria-hidden="true"
          />
        </div>

        <div className="space-y-2">
          <h3 className="font-semibold">
            Nothing here yet
          </h3>

          <p className="max-w-sm text-sm text-muted-foreground">
            {description}
          </p>
        </div>
      </div>
    </section>
  );
}