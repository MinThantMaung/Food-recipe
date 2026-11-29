import { CloudOff, RefreshCw } from "lucide-react";

import { Button } from "@/components/ui/button";

type SectionErrorProps = {
  title: string;
  description?: string;
  onRetry: () => void;
  isRetrying?: boolean;
};

export function SectionError({
  title,
  description = "Something went wrong. Please try again.",
  onRetry,
  isRetrying = false,
}: SectionErrorProps) {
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
          <CloudOff
            className="size-6 text-orange-500"
            aria-hidden="true"
          />
        </div>

        <div className="space-y-2" role="status">
          <h3 className="font-semibold">
            Unable to load content
          </h3>

          <p className="max-w-sm text-sm text-muted-foreground">
            {description}
          </p>
        </div>

        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={onRetry}
          disabled={isRetrying}
          className="cursor-pointer"
        >
          <RefreshCw
            className={`size-4 ${
              isRetrying ? "animate-spin" : ""
            }`}
            aria-hidden="true"
          />

          {isRetrying ? "Retrying..." : "Try again"}
        </Button>
      </div>
    </section>
  );
}