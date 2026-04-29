export default function Loading() {
  return (
    <div className="max-w-6xl mx-auto px-6 py-16">
      <div className="animate-pulse">
        <div className="h-4 w-24 bg-ocean-100 rounded mb-3" />
        <div className="h-12 w-2/3 bg-ocean-100 rounded mb-4" />
        <div className="h-5 w-1/2 bg-ocean-100 rounded mb-12" />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {Array.from({ length: 6 }).map((_, i) => (
            <div
              key={i}
              className="bg-white rounded-2xl border border-ocean-100 overflow-hidden"
            >
              <div className="h-32 bg-ocean-100" />
              <div className="p-6 space-y-3">
                <div className="h-5 w-3/4 bg-ocean-100 rounded" />
                <div className="h-4 w-full bg-ocean-50 rounded" />
                <div className="h-4 w-5/6 bg-ocean-50 rounded" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
