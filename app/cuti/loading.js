export default function CutiLoading() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-[#0d1117]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header skeleton */}
        <div className="mb-10 space-y-3 animate-pulse">
          <div className="h-5 w-48 bg-gray-200 dark:bg-gray-800 rounded-full" />
          <div className="h-10 w-80 bg-gray-200 dark:bg-gray-800 rounded-lg" />
          <div className="h-4 w-96 bg-gray-200 dark:bg-gray-800 rounded" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 animate-pulse">
          <div className="lg:col-span-2 space-y-4">
            {[...Array(3)].map((_, i) => (
              <div
                key={i}
                className="bg-white dark:bg-[#161b22] rounded-2xl border border-gray-200 dark:border-gray-800 overflow-hidden"
              >
                <div className="px-6 py-4 border-b border-gray-100 dark:border-gray-800">
                  <div className="h-5 w-40 bg-gray-200 dark:bg-gray-700 rounded" />
                </div>
                <div className="p-4 space-y-3">
                  {[...Array(4)].map((_, j) => (
                    <div key={j} className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-gray-200 dark:bg-gray-700 rounded-xl flex-shrink-0" />
                      <div className="flex-1 space-y-2">
                        <div className="h-4 w-3/4 bg-gray-200 dark:bg-gray-700 rounded" />
                        <div className="h-3 w-1/2 bg-gray-200 dark:bg-gray-700 rounded" />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="space-y-4">
            <div className="bg-white dark:bg-[#161b22] rounded-2xl border border-gray-200 dark:border-gray-800 overflow-hidden">
              <div className="px-6 py-4 border-b border-gray-100 dark:border-gray-800">
                <div className="h-5 w-32 bg-gray-200 dark:bg-gray-700 rounded" />
              </div>
              <div className="p-5 space-y-4">
                {[...Array(4)].map((_, i) => (
                  <div key={i} className="flex justify-between items-center">
                    <div className="h-3 w-32 bg-gray-200 dark:bg-gray-700 rounded" />
                    <div className="h-6 w-8 bg-gray-200 dark:bg-gray-700 rounded" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Loading text */}
        <div className="flex items-center justify-center gap-3 mt-6 text-sm text-gray-400 dark:text-gray-600 font-mono">
          <div className="flex gap-1">
            {[...Array(3)].map((_, i) => (
              <div
                key={i}
                className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-bounce"
                style={{ animationDelay: `${i * 0.15}s` }}
              />
            ))}
          </div>
          Mengambil data hari libur nasional...
        </div>
      </div>
    </div>
  );
}
