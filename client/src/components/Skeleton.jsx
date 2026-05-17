export default function SkeletonGrid({ count = 3 }) {
  return (
    <div className="grid gap-5 md:grid-cols-3">
      {Array.from({ length: count }).map((_, index) => (
        <div key={index} className="h-72 animate-pulse rounded-lg border border-line bg-panel" />
      ))}
    </div>
  );
}
