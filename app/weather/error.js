'use client';

import { useEffect } from 'react';

export default function WeatherError({ error, reset }) {
  useEffect(() => {
    console.error('Weather fetch error:', error);
  }, [error]);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-[#0d1117]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Error panel */}
        <div className="bg-white dark:bg-[#161b22] rounded-2xl border border-red-500/20 shadow-xl overflow-hidden">
          {/* Header bar */}
          <div className="flex items-center gap-3 px-6 py-4 border-b border-red-500/10 bg-red-500/5">
            <div className="flex gap-1.5">
              <div className="w-3 h-3 rounded-full bg-red-400" />
              <div className="w-3 h-3 rounded-full bg-yellow-400 opacity-30" />
              <div className="w-3 h-3 rounded-full bg-green-400 opacity-30" />
            </div>
            <span className="text-xs font-mono text-red-400/70">weather.fetch — ERROR</span>
            <div className="ml-auto flex items-center gap-1.5 text-xs text-red-400 font-mono">
              <span className="w-1.5 h-1.5 rounded-full bg-red-500" />
              FAILED
            </div>
          </div>

          <div className="p-8 sm:p-12 text-center">
            <div className="text-6xl mb-6">🌩️</div>

            <h2
              className="text-2xl sm:text-3xl font-black text-gray-900 dark:text-white mb-3"
              style={{ fontFamily: 'Cinzel, serif' }}
            >
              Kota Tidak Ditemukan
            </h2>

            <div className="max-w-md mx-auto mb-6">
              <div className="bg-red-500/5 border border-red-500/20 rounded-xl p-4 text-left mb-4">
                <div className="flex items-start gap-2">
                  <span className="text-red-400 font-mono text-xs mt-0.5">ERROR:</span>
                  <p className="text-red-400 text-sm font-mono leading-relaxed">
                    {error?.message || 'Gagal mengambil data cuaca.'}
                  </p>
                </div>
              </div>

              <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed">
                Periksa ejaan nama kota dan pastikan kota yang Anda cari berada di Indonesia.
                Coba gunakan nama kota dalam bahasa Indonesia.
              </p>
            </div>

            {/* Suggested cities */}
            <div className="mb-6">
              <p className="text-xs font-mono text-gray-400 dark:text-gray-600 mb-3">KOTA YANG TERSEDIA:</p>
              <div className="flex flex-wrap justify-center gap-2">
                {['Jakarta', 'Surabaya', 'Yogyakarta', 'Bandung', 'Semarang'].map((city) => (
                  <a
                    key={city}
                    href={`/weather?city=${city}`}
                    className="px-3 py-1.5 rounded-lg border border-gray-200 dark:border-gray-700 text-sm text-gray-600 dark:text-gray-400 hover:border-amber-500/40 hover:text-amber-500 transition-all"
                  >
                    {city}
                  </a>
                ))}
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <button
                onClick={reset}
                className="px-6 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-[#0d1117] font-semibold text-sm transition-all hover:shadow-lg hover:shadow-amber-500/20 active:scale-95"
              >
                Coba Lagi
              </button>
              <a
                href="/weather"
                className="px-6 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-400 font-semibold text-sm hover:border-amber-500/40 hover:text-amber-500 transition-all text-center"
              >
                Kembali ke Cuaca
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
