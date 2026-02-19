/**
 * LoadingSkeleton - Netflix-style loading placeholder
 */
export function RowSkeleton() {
  return (
    <section className="mb-12 animate-pulse">
      <div className="h-6 w-48 bg-netflix-dark rounded mb-3 ml-4 md:ml-8" />
      <div className="flex gap-2 px-4 md:px-8 overflow-hidden">
        {[1, 2, 3, 4, 5].map((i) => (
          <div
            key={i}
            className="flex-shrink-0 w-[200px] aspect-[2/3] bg-netflix-dark rounded"
          />
        ))}
      </div>
    </section>
  );
}

export function HeroSkeleton() {
  return (
    <div className="h-[56.25vw] max-h-[80vh] min-h-[400px] bg-netflix-dark animate-pulse" />
  );
}

export function CardSkeleton() {
  return (
    <div className="flex-shrink-0 w-[200px] animate-pulse">
      <div className="aspect-[2/3] bg-netflix-dark rounded" />
      <div className="h-4 mt-2 bg-netflix-dark rounded w-3/4" />
    </div>
  );
}
