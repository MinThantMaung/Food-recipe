import { Skeleton } from "@/components/ui/skeleton";

type SectionSkeletonProps = {
  label: string;
  count?: number;
};

export function SectionSkeleton({
  label,
  count = 4,
}: SectionSkeletonProps) {
  return (
    <section
      className="space-y-6 py-8"
      role="status"
      aria-label={`Loading ${label}`}
      aria-busy="true"
    >
      <Skeleton className="h-7 w-48" />

      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        {Array.from({ length: count }, (_, index) => (
          <div key={index} className="space-y-3">
            <Skeleton className="aspect-4/3 w-full rounded-xl" />

            <Skeleton className="h-4 w-3/4" />

            <Skeleton className="h-3 w-1/2" />
          </div>
        ))}
      </div>

      <span className="sr-only">
        Loading {label}...
      </span>
    </section>
  );
}