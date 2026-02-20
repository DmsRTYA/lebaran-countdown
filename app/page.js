import CountdownTimer from '../components/CountdownTimer';
import GreetingGenerator from '../components/GreetingGenerator';

export default function HomePage() {
  return (
    <div className="min-h-screen">
      {/* Hero section with grid background */}
      <div className="relative overflow-hidden bg-white dark:bg-[#0d1117]">
        {/* Grid pattern */}
        <div
          className="absolute inset-0 opacity-30 dark:opacity-100"
          style={{
            backgroundImage:
              "linear-gradient(rgba(245,158,11,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(245,158,11,0.06) 1px, transparent 1px)",
            backgroundSize: "40px 40px",
          }}
        />

        {/* Radial glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-amber-500/5 dark:bg-amber-500/8 rounded-full blur-3xl" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          {/* Header */}
          <div className="text-center mb-12">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-amber-500/30 bg-amber-500/5 text-amber-500 text-xs font-mono mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse" />
              LIVE • Idul Fitri 1446H
            </div>

            <h1
              className="text-4xl sm:text-5xl lg:text-6xl font-black text-gray-900 dark:text-white mb-4 leading-tight"
              style={{ fontFamily: "Cinzel, serif" }}
            >
              LEBARAN
              <span className="block text-amber-500">COUNTDOWN</span>
            </h1>

            <p className="text-gray-500 dark:text-gray-400 text-sm sm:text-base max-w-lg mx-auto leading-relaxed">
              Pantau hitungan mundur Idul Fitri secara real-time, cuaca jalur
              mudik, dan optimalkan cuti Lebaran kamu.
            </p>
          </div>

          {/* Main countdown panel */}
          <div className="max-w-3xl mx-auto">
            <div className="bg-white dark:bg-[#161b22] rounded-2xl border border-gray-200 dark:border-gray-800 shadow-xl overflow-hidden panel-hover">
              {/* Panel header */}
              <div className="flex items-center gap-3 px-6 py-4 border-b border-gray-100 dark:border-gray-800 bg-gray-50 dark:bg-[#0d1117]/50">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-red-400" />
                  <div className="w-3 h-3 rounded-full bg-yellow-400" />
                  <div className="w-3 h-3 rounded-full bg-green-400" />
                </div>
                <span className="text-xs font-mono text-gray-500 dark:text-gray-500">
                  lebaran.countdown — real-time
                </span>
                <div className="ml-auto flex items-center gap-1.5 text-xs text-emerald-500 font-mono">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  RUNNING
                </div>
              </div>

              <div className="p-6 sm:p-8">
                <CountdownTimer />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Stats bar */}
      <div className="border-y border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-[#161b22]/50 py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center sm:justify-between gap-4 sm:gap-0 text-xs font-mono text-gray-500 dark:text-gray-500">
            {[
              { label: "Tahun Hijriah", value: "1446H" },
              { label: "Bulan Syawal", value: "1 Syawal" },
              { label: "Masehi", value: "20 Mar 2026" },
              { label: "Hari Cuti Bersama", value: "~6 hari" },
            ].map((stat) => (
              <div key={stat.label} className="flex items-center gap-2">
                <span className="text-amber-500/60">›</span>
                <span>{stat.label}:</span>
                <span className="text-gray-900 dark:text-white font-semibold">
                  {stat.value}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
          {/* Left: Greeting Generator — takes 3/5 */}
          <div className="lg:col-span-3">
            <div className="bg-white dark:bg-[#161b22] rounded-2xl border border-gray-200 dark:border-gray-800 shadow-md panel-hover h-full">
              {/* Header */}
              <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 dark:border-gray-800">
                <div className="flex items-center gap-2">
                  <span className="text-lg">✉️</span>
                  <h2
                    className="font-semibold text-gray-900 dark:text-white text-sm"
                    style={{ fontFamily: "Cinzel, serif" }}
                  >
                    Generator Ucapan
                  </h2>
                </div>
                <span className="text-xs font-mono text-gray-400 dark:text-gray-600 bg-gray-100 dark:bg-gray-800 px-2 py-1 rounded">
                  v1.0.0
                </span>
              </div>

              <div className="p-6">
                <GreetingGenerator />
              </div>
            </div>
          </div>

          {/* Right: Quick links panel — takes 2/5 */}
          <div className="lg:col-span-2 space-y-6">
            {/* ============================================================
                🎨 KOTAK LAMPION & MASJID (yang ditandai kotak hijau)
                ============================================================
                Perbaikan: gradient blur dikurangi dari h-16 menjadi h-8
                agar tidak menutupi teks "Idul Fitri 1446H" di bawahnya.
                
                Untuk mengatur ulang:
                - Naikkan blur (lebih gelap): ganti h-8 → h-12 atau h-16
                - Turunkan blur (lebih terang): ganti h-8 → h-4 atau h-2
                - Hapus blur sama sekali: hapus baris <div className="absolute..."> di bawah
            ============================================================ */}
            <div className="bg-white dark:bg-[#161b22] rounded-2xl border border-gray-200 dark:border-gray-800 shadow-md overflow-hidden panel-hover">
              <div className="relative h-40 bg-gradient-to-br from-amber-900/30 via-emerald-900/20 to-amber-900/30 flex items-center justify-center">
                {/* Lampion & Masjid */}
                <div className="relative flex gap-8 items-end justify-center pt-4">
                  <div className="lantern-sway text-5xl">🎊</div>
                  <div className="text-6xl -mb-2">🕌</div>
                  <div className="lantern-sway-delay text-5xl">🎊</div>
                </div>

                {/* 
                  ✅ FIX BLUR: dikurangi dari h-16 → h-8 agar tidak menutupi teks.
                  Jika ingin ubah lagi, ganti angka h-8 di bawah ini.
                */}
                <div className="absolute bottom-0 inset-x-0 h-8 bg-gradient-to-t from-white dark:from-[#161b22] to-transparent" />
              </div>

              {/* Teks keterangan — sekarang tidak tertutupi blur */}
              <div className="px-6 py-4">
                <p className="text-center text-xs text-gray-500 dark:text-gray-500 font-mono">
                  Idul Fitri 1446H — Selamat Datang Kemenangan
                </p>
              </div>
            </div>

            {/* Quick navigation links */}
            <div className="bg-white dark:bg-[#161b22] rounded-2xl border border-gray-200 dark:border-gray-800 shadow-md">
              <div className="px-6 py-4 border-b border-gray-100 dark:border-gray-800">
                <h3
                  className="font-semibold text-gray-900 dark:text-white text-sm"
                  style={{ fontFamily: "Cinzel, serif" }}
                >
                  Fitur Lainnya
                </h3>
              </div>
              <div className="p-3 space-y-1">
                {[
                  {
                    href: "/weather",
                    icon: "🌤️",
                    title: "Cuaca Jalur Mudik",
                    desc: "Pantau cuaca kota tujuan",
                    color: "blue",
                  },
                  {
                    href: "/cuti",
                    icon: "📅",
                    title: "Kalkulator Cuti",
                    desc: "Optimalkan hari cuti kamu",
                    color: "green",
                  },
                ].map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    className="flex items-center gap-3 p-3 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-all group"
                  >
                    <div
                      className={`w-10 h-10 rounded-lg flex items-center justify-center text-xl ${
                        item.color === "blue"
                          ? "bg-blue-500/10"
                          : "bg-emerald-500/10"
                      }`}
                    >
                      {item.icon}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-900 dark:text-white group-hover:text-amber-500 transition-colors">
                        {item.title}
                      </p>
                      <p className="text-xs text-gray-500 dark:text-gray-500">
                        {item.desc}
                      </p>
                    </div>
                    <svg
                      className="w-4 h-4 text-gray-400 group-hover:text-amber-500 group-hover:translate-x-0.5 transition-all"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 5l7 7-7 7"
                      />
                    </svg>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
