export default function WeatherLoading() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-[#0d1117]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header skeleton */}
        <div className="mb-8 space-y-3 animate-pulse">
          <div className="h-5 w-40 bg-gray-200 dark:bg-gray-800 rounded-full" />
          <div className="h-10 w-72 bg-gray-200 dark:bg-gray-800 rounded-lg" />
          <div className="h-4 w-56 bg-gray-200 dark:bg-gray-800 rounded" />
        </div>

        {/* Search skeleton */}
        <div className="mb-8 animate-pulse">
          <div className="flex gap-3">
            <div className="flex-1 h-12 bg-gray-200 dark:bg-gray-800 rounded-xl" />
            <div className="w-28 h-12 bg-amber-500/20 rounded-xl" />
          </div>
          <div className="flex gap-2 mt-3">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="h-6 w-20 bg-gray-200 dark:bg-gray-800 rounded-lg" />
            ))}
          </div>
        </div>

        {/* Weather card skeleton */}
        <div className="bg-white dark:bg-[#161b22] rounded-2xl border border-gray-200 dark:border-gray-800 shadow-xl overflow-hidden animate-pulse">
          {/* Top section */}
          <div className="p-8 bg-gradient-to-br from-blue-600/5 to-transparent">
            <div className="flex justify-between items-start">
              <div className="space-y-3">
                <div className="h-4 w-24 bg-gray-200 dark:bg-gray-700 rounded" />
                <div className="h-10 w-48 bg-gray-200 dark:bg-gray-700 rounded-lg" />
                <div className="h-4 w-32 bg-gray-200 dark:bg-gray-700 rounded" />
              </div>
              <div className="text-right space-y-2">
                <div className="w-16 h-16 bg-gray-200 dark:bg-gray-700 rounded-full mx-auto" />
                <div className="h-12 w-28 bg-gray-200 dark:bg-gray-700 rounded-lg" />
              </div>
            </div>
          </div>

          {/* Stats grid skeleton */}
          <div className="grid grid-cols-2 sm:grid-cols-4 divide-x divide-y divide-gray-100 dark:divide-gray-800 border-t border-gray-100 dark:border-gray-800">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="p-5 flex flex-col items-center gap-2">
                <div className="w-8 h-8 bg-gray-200 dark:bg-gray-700 rounded-full" />
                <div className="h-4 w-16 bg-gray-200 dark:bg-gray-700 rounded" />
                <div className="h-3 w-20 bg-gray-200 dark:bg-gray-700 rounded" />
              </div>
            ))}
          </div>
        </div>

        {/* Loading indicator */}
        <div className="flex items-center justify-center gap-3 mt-6 text-sm text-gray-400 dark:text-gray-600 font-mono">
          <div className="flex gap-1">
            {[...Array(3)].map((_, i) => (
              <div
                key={i}
                className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-bounce"
                style={{ animationDelay: `${i * 0.15}s` }}
              />
            ))}
          </div>
          Mengambil data cuaca...
        </div>
      </div>
    </div>
  );
}
