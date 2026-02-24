export function CardSkeleton({
  showImage = true,
  lines = 2,
}: {
  showImage?: boolean;
  lines?: number;
}) {
  return (
    <div data-testid="card-skeleton" className="animate-pulse">
      {showImage && (
        <div data-testid="skeleton-image" className="h-48 bg-gray-200" />
      )}

      {Array.from({ length: lines }).map((_, i) => (
        <div key={i} data-testid="skeleton-line" className="h-4 bg-gray-200" />
      ))}
    </div>
  );
}
