export default function Loading() {
  return (
    <div className="px-4 sm:px-6 pt-16 sm:pt-20 pb-16 sm:pb-20 mx-auto max-w-3xl animate-pulse">
      <div className="h-4 w-24 bg-muted-light rounded" />
      <div className="mt-4 h-8 w-48 bg-muted-light rounded" />
      <div className="mt-8 space-y-4">
        {[1, 2, 3].map((i) => (
          <div key={i} className="flex items-center justify-between py-4 border-b border-border/30">
            <div className="h-5 w-56 bg-muted-light rounded" />
            <div className="h-4 w-20 bg-muted-light rounded" />
          </div>
        ))}
      </div>
    </div>
  );
}
