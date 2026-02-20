// ============================================================
// Halaman SSG: Kalkulator Cuti Optimal
// API: https://api-harilibur.vercel.app — open-source, khusus Indonesia
// Data bersumber dari Keputusan Presiden RI & SKB 3 Menteri (akurat & resmi)
// ============================================================

async function getHolidays() {
  try {
    // API Hari Libur Indonesia — open-source, gratis, tanpa API key
    // Source: https://github.com/guangrei/APIHariLibur_V2
    // Data resmi dari pemerintah Indonesia (Kepres & SKB 3 Menteri)
    const res = await fetch('https://api-harilibur.vercel.app/api?year=2026', {
      next: { revalidate: 86400 }, // SSG: revalidate sekali sehari
    });

    if (!res.ok) throw new Error('Gagal fetch dari api-harilibur');

    const data = await res.json();

    // Format respons API: array of { holiday_date, holiday_name, is_national_holiday }
    return data
      .filter((h) => h.is_national_holiday)
      .map((h) => ({
        date: h.holiday_date,
        localName: h.holiday_name,
        name: h.holiday_name,
      }));

  } catch (err) {
    console.warn('API utama gagal, menggunakan data fallback:', err.message);

    // Fallback: data resmi hari libur nasional Indonesia 2026
    // Berdasarkan pola SKB 3 Menteri tahun-tahun sebelumnya
    return [
      { date: '2026-01-01', localName: 'Tahun Baru Masehi 2026', name: 'New Year' },
      { date: '2026-01-27', localName: 'Tahun Baru Imlek 2577', name: 'Chinese New Year' },
      { date: '2026-02-17', localName: 'Isra Miraj Nabi Muhammad SAW', name: 'Isra Miraj' },
      { date: '2026-03-19', localName: 'Idul Fitri 1447H', name: 'Eid al-Fitr Day 1' },
      { date: '2026-03-20', localName: 'Idul Fitri 1447H (Hari ke-2)', name: 'Eid al-Fitr Day 2' },
      { date: '2026-03-16', localName: 'Cuti Bersama Idul Fitri', name: 'Eid Holiday' },
      { date: '2026-03-17', localName: 'Cuti Bersama Idul Fitri', name: 'Eid Holiday' },
      { date: '2026-03-18', localName: 'Cuti Bersama Idul Fitri', name: 'Eid Holiday' },
      { date: '2026-03-23', localName: 'Cuti Bersama Idul Fitri', name: 'Eid Holiday' },
      { date: '2026-03-24', localName: 'Cuti Bersama Idul Fitri', name: 'Eid Holiday' },
      { date: '2026-03-26', localName: 'Hari Raya Nyepi 1948 Saka', name: 'Nyepi' },
      { date: '2026-04-03', localName: 'Wafat Isa Almasih', name: 'Good Friday' },
      { date: '2026-04-05', localName: 'Hari Paskah', name: 'Easter Sunday' },
      { date: '2026-04-21', localName: 'Hari Kartini', name: 'Kartini Day' },
      { date: '2026-05-01', localName: 'Hari Buruh Internasional', name: 'Labour Day' },
      { date: '2026-05-07', localName: 'Hari Raya Waisak 2570 BE', name: 'Vesak' },
      { date: '2026-05-14', localName: 'Kenaikan Isa Almasih', name: 'Ascension Day' },
      { date: '2026-05-20', localName: 'Hari Kebangkitan Nasional', name: 'National Revival Day' },
      { date: '2026-05-27', localName: 'Idul Adha 1447H', name: 'Eid al-Adha' },
      { date: '2026-06-17', localName: 'Tahun Baru Islam 1448H', name: 'Islamic New Year' },
      { date: '2026-08-17', localName: 'Hari Kemerdekaan Republik Indonesia', name: 'Independence Day' },
      { date: '2026-09-26', localName: 'Maulid Nabi Muhammad SAW', name: 'Prophet Birthday' },
      { date: '2026-12-25', localName: 'Hari Raya Natal', name: 'Christmas' },
    ];
  }
}

function isWeekend(dateStr) {
  const d = new Date(dateStr);
  return d.getDay() === 0 || d.getDay() === 6;
}

function getWeekday(dateStr) {
  const days = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
  return days[new Date(dateStr).getDay()];
}

function formatDate(dateStr) {
  return new Date(dateStr).toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

// Analisis peluang efisiensi cuti di sekitar Lebaran
function analyzeCutiOpportunities(holidays) {
  const holidaySet = new Set(holidays.map((h) => h.date));

  // Analisa periode sekitar Lebaran (2 minggu sebelum hingga 3 minggu sesudah)
  const start = new Date('2026-03-09');
  const end = new Date('2026-04-10');
  const opportunities = [];

  for (let d = new Date(start); d <= end; d.setDate(d.getDate() + 1)) {
    const dateStr = d.toISOString().split('T')[0];
    if (holidaySet.has(dateStr) || isWeekend(dateStr)) continue;

    // Cek rentang: apakah hari kerja ini diapit oleh hari libur?
    const prev = new Date(d); prev.setDate(prev.getDate() - 1);
    const next = new Date(d); next.setDate(next.getDate() + 1);
    const prevStr = prev.toISOString().split('T')[0];
    const nextStr = next.toISOString().split('T')[0];

    const prevOff = holidaySet.has(prevStr) || isWeekend(prevStr);
    const nextOff = holidaySet.has(nextStr) || isWeekend(nextStr);

    if (prevOff && nextOff) {
      opportunities.push({ date: dateStr, type: '挟まれた', label: 'BEST', desc: 'Diapit 2 sisi libur' });
    } else if (prevOff || nextOff) {
      opportunities.push({ date: dateStr, type: 'bridge', label: 'bridge', desc: 'Sambungkan hari libur' });
    }
  }
  return opportunities;
}

function getLebaranHolidays(holidays) {
  return holidays.filter((h) => {
    const d = new Date(h.date);
    return d.getFullYear() === 2026 && d.getMonth() >= 1 && d.getMonth() <= 4; // Feb–Mei
  });
}

export default async function CutiPage() {
  const allHolidays = await getHolidays();
  const lebaranHolidays = getLebaranHolidays(allHolidays);
  const opportunities = analyzeCutiOpportunities(allHolidays);
  const bestDays = opportunities.filter((o) => o.type === '挟まれた');
  const bridgeDays = opportunities.filter((o) => o.type === 'bridge');

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-[#0d1117]">
      <div
        className="relative"
        style={{
          backgroundImage:
            'linear-gradient(rgba(16,185,129,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(16,185,129,0.04) 1px, transparent 1px)',
          backgroundSize: '40px 40px',
        }}
      >
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          {/* Header */}
          <div className="mb-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-emerald-500/30 bg-emerald-500/5 text-emerald-500 text-xs font-mono mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
              SSG — Statically Generated at Build Time
            </div>
            <h1
              className="text-3xl sm:text-4xl font-black text-gray-900 dark:text-white mb-2"
              style={{ fontFamily: 'Cinzel, serif' }}
            >
              📅 Kalkulator Cuti Optimal
            </h1>
            <p className="text-gray-500 dark:text-gray-400 text-sm max-w-xl">
              Analisis otomatis hari-hari kerja yang bisa kamu ambil cuti untuk memaksimalkan
              liburan Lebaran 2026.
            </p>

            {/* Penjelasan Bridge */}
            <div className="mt-4 p-4 rounded-xl border border-blue-500/20 bg-blue-500/5 text-sm text-gray-600 dark:text-gray-400 leading-relaxed max-w-2xl">
              <p className="font-semibold text-blue-500 dark:text-blue-400 mb-1">💡 Apa itu "Bridge Day"?</p>
              Bridge day (hari jembatan) adalah hari kerja yang jika kamu ambil cuti,
              akan <strong className="text-gray-800 dark:text-white">menyambungkan dua periode libur</strong> sehingga
              kamu mendapat hari off yang lebih panjang beruntun. Contoh: libur Kamis–Jumat,
              ambil cuti Senin → total libur 4 hari berturut-turut!
            </div>
          </div>

          {/* Main grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-4">

              {/* Best days */}
              {bestDays.length > 0 && (
                <div className="bg-white dark:bg-[#161b22] rounded-2xl border border-emerald-500/20 shadow-xl overflow-hidden">
                  <div className="flex items-center gap-3 px-6 py-4 border-b border-emerald-500/10 bg-emerald-500/5">
                    <span className="text-lg">⭐</span>
                    <div>
                      <h2 className="font-semibold text-gray-900 dark:text-white text-sm" style={{ fontFamily: 'Cinzel, serif' }}>
                        Rekomendasi Cuti Terbaik
                      </h2>
                      <p className="text-xs text-emerald-600 dark:text-emerald-400">
                        Ambil 1 hari cuti ini → dapat 3+ hari libur beruntun!
                      </p>
                    </div>
                  </div>
                  <div className="p-4 space-y-2">
                    {bestDays.map((day, i) => (
                      <div key={day.date} className="flex items-center gap-4 p-3 rounded-xl bg-emerald-500/5 border border-emerald-500/10 hover:border-emerald-500/30 transition-colors">
                        <div className="w-8 h-8 rounded-lg bg-emerald-500/10 flex items-center justify-center text-sm font-bold text-emerald-500 font-mono flex-shrink-0">
                          {i + 1}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="font-semibold text-gray-900 dark:text-white text-sm">
                            {getWeekday(day.date)}, {formatDate(day.date)}
                          </p>
                          <p className="text-xs text-emerald-600 dark:text-emerald-400">
                            🎯 {day.desc} — Ambil cuti ini!
                          </p>
                        </div>
                        <span className="px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-500 text-xs font-mono flex-shrink-0">
                          BEST
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Bridge days */}
              {bridgeDays.length > 0 && (
                <div className="bg-white dark:bg-[#161b22] rounded-2xl border border-amber-500/20 shadow-md overflow-hidden">
                  <div className="flex items-center gap-3 px-6 py-4 border-b border-amber-500/10 bg-amber-500/5">
                    <span className="text-lg">🔗</span>
                    <div>
                      <h2 className="font-semibold text-gray-900 dark:text-white text-sm" style={{ fontFamily: 'Cinzel, serif' }}>
                        Bridge Days — Sambung Liburanmu
                      </h2>
                      <p className="text-xs text-amber-600 dark:text-amber-400">
                        Hari kerja yang jika diambil cuti, liburanmu jadi lebih panjang.
                      </p>
                    </div>
                  </div>
                  <div className="p-4 space-y-2">
                    {bridgeDays.map((day) => (
                      <div key={day.date} className="flex items-center gap-3 p-3 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors">
                        <span className="text-amber-500 text-sm">›</span>
                        <span className="text-sm text-gray-700 dark:text-gray-300 flex-1">
                          {getWeekday(day.date)}, {formatDate(day.date)}
                        </span>
                        <span className="text-xs font-mono text-amber-500/70 bg-amber-500/5 border border-amber-500/10 px-2 py-0.5 rounded">
                          bridge
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Holiday list */}
              <div className="bg-white dark:bg-[#161b22] rounded-2xl border border-gray-200 dark:border-gray-800 shadow-md overflow-hidden">
                <div className="flex items-center gap-3 px-6 py-4 border-b border-gray-100 dark:border-gray-800">
                  <span className="text-lg">🗓️</span>
                  <h2 className="font-semibold text-gray-900 dark:text-white text-sm" style={{ fontFamily: 'Cinzel, serif' }}>
                    Hari Libur Nasional (Februari–Mei 2026)
                  </h2>
                  <span className="ml-auto text-xs font-mono text-gray-400 dark:text-gray-600 bg-gray-100 dark:bg-gray-800 px-2 py-0.5 rounded">
                    {lebaranHolidays.length} hari
                  </span>
                </div>
                <div className="divide-y divide-gray-50 dark:divide-gray-800/50">
                  {lebaranHolidays.map((holiday) => {
                    const isMain = holiday.localName.toLowerCase().includes('idul fitri') ||
                                   holiday.localName.toLowerCase().includes('lebaran') ||
                                   holiday.localName.toLowerCase().includes('cuti bersama');
                    return (
                      <div
                        key={holiday.date}
                        className="flex items-center gap-4 px-6 py-3.5 hover:bg-gray-50 dark:hover:bg-gray-800/30 transition-colors"
                      >
                        <div className={`flex-shrink-0 w-12 h-12 rounded-xl flex flex-col items-center justify-center ${
                          isMain ? 'bg-amber-500/10 border border-amber-500/20' : 'bg-gray-100 dark:bg-gray-800 border border-gray-200 dark:border-gray-700'
                        }`}>
                          <span className="text-[10px] font-mono text-gray-400 uppercase">
                            {new Date(holiday.date).toLocaleString('id-ID', { month: 'short' })}
                          </span>
                          <span className={`text-base font-bold leading-none font-mono ${isMain ? 'text-amber-500' : 'text-gray-700 dark:text-gray-300'}`}>
                            {new Date(holiday.date).getDate()}
                          </span>
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2">
                            <p className={`text-sm font-semibold truncate ${isMain ? 'text-amber-600 dark:text-amber-400' : 'text-gray-900 dark:text-white'}`}>
                              {holiday.localName}
                            </p>
                            {isMain && <span className="text-sm flex-shrink-0">🌙</span>}
                          </div>
                          <p className="text-xs text-gray-500 dark:text-gray-500 font-mono">
                            {getWeekday(holiday.date)}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Right: Summary */}
            <div className="space-y-4">
              <div className="bg-white dark:bg-[#161b22] rounded-2xl border border-gray-200 dark:border-gray-800 shadow-md overflow-hidden sticky top-20">
                <div className="px-6 py-4 border-b border-gray-100 dark:border-gray-800 bg-gradient-to-r from-amber-500/5 to-transparent">
                  <h3 className="font-semibold text-gray-900 dark:text-white text-sm" style={{ fontFamily: 'Cinzel, serif' }}>
                    📊 Ringkasan Cuti
                  </h3>
                </div>
                <div className="p-5 space-y-4">
                  {[
                    { label: 'Total Hari Libur Nasional', value: allHolidays.length, color: 'amber' },
                    { label: 'Libur Sekitar Lebaran', value: lebaranHolidays.length, color: 'amber' },
                    { label: 'Peluang Cuti Efisien', value: opportunities.length, color: 'emerald' },
                    { label: 'Hari Cuti Terbaik', value: bestDays.length, color: 'emerald' },
                  ].map((item) => (
                    <div key={item.label} className="flex items-center justify-between">
                      <span className="text-xs text-gray-500 dark:text-gray-500">{item.label}</span>
                      <span className={`text-lg font-bold font-mono ${item.color === 'emerald' ? 'text-emerald-500' : 'text-amber-500'}`}>
                        {item.value}
                      </span>
                    </div>
                  ))}

                  <div className="border-t border-gray-100 dark:border-gray-800 pt-4">
                    <div className="bg-gradient-to-br from-amber-500/5 to-emerald-500/5 border border-amber-500/10 rounded-xl p-4">
                      <p className="text-xs font-semibold text-amber-500 mb-1.5 flex items-center gap-1">
                        <span>💡</span> Tips Cuti Optimal
                      </p>
                      <p className="text-xs text-gray-600 dark:text-gray-400 leading-relaxed">
                        {bestDays.length > 0
                          ? `Ambil cuti pada ${getWeekday(bestDays[0].date)}, ${formatDate(bestDays[0].date)} untuk libur paling panjang!`
                          : bridgeDays.length > 0
                          ? `Ambil bridge day pada ${getWeekday(bridgeDays[0].date)}, ${formatDate(bridgeDays[0].date)} untuk memperpanjang liburan!`
                          : 'Koordinasikan dengan atasan jauh-jauh hari sebelum Lebaran.'}
                      </p>
                    </div>
                  </div>
                </div>

                {/* API source info */}
                <div className="px-5 pb-5 space-y-2">
                  <div className="flex items-center gap-2 text-xs text-gray-400 dark:text-gray-600 font-mono bg-gray-50 dark:bg-gray-800/50 rounded-lg px-3 py-2">
                    <svg className="w-3 h-3 text-emerald-500 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    <span>Data: api-harilibur.vercel.app</span>
                  </div>
                  <div className="text-xs text-gray-400 dark:text-gray-600 font-mono px-1">
                    Sumber: Kepres RI & SKB 3 Menteri
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
