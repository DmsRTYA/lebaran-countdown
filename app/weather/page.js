import Image from 'next/image';
import { Suspense } from 'react';

// ============================================================
// KONFIGURASI API KEY
// Tambahkan file .env.local di root project dengan isi:
// OPENWEATHER_API_KEY=api_key_anda_di_sini
// Daftar gratis di: https://openweathermap.org/api
// ============================================================

// Mock data untuk development (digunakan jika API key tidak tersedia)
const MOCK_DATA = {
  jakarta: {
    name: 'Jakarta',
    sys: { country: 'ID', sunrise: 1710893400, sunset: 1710937800 },
    main: { temp: 31, feels_like: 36, humidity: 78, temp_min: 27, temp_max: 33 },
    weather: [{ description: 'Berawan sebagian', icon: '02d', main: 'Clouds' }],
    wind: { speed: 3.2 },
    visibility: 8000,
    clouds: { all: 40 },
  },
  surabaya: {
    name: 'Surabaya',
    sys: { country: 'ID', sunrise: 1710891600, sunset: 1710935400 },
    main: { temp: 33, feels_like: 39, humidity: 70, temp_min: 28, temp_max: 35 },
    weather: [{ description: 'Langit cerah', icon: '01d', main: 'Clear' }],
    wind: { speed: 4.1 },
    visibility: 10000,
    clouds: { all: 5 },
  },
  yogyakarta: {
    name: 'Yogyakarta',
    sys: { country: 'ID', sunrise: 1710892200, sunset: 1710936000 },
    main: { temp: 28, feels_like: 32, humidity: 82, temp_min: 24, temp_max: 30 },
    weather: [{ description: 'Hujan ringan', icon: '10d', main: 'Rain' }],
    wind: { speed: 2.5 },
    visibility: 6000,
    clouds: { all: 75 },
  },
  bandung: {
    name: 'Bandung',
    sys: { country: 'ID', sunrise: 1710893100, sunset: 1710937200 },
    main: { temp: 23, feels_like: 25, humidity: 85, temp_min: 19, temp_max: 25 },
    weather: [{ description: 'Mendung', icon: '04d', main: 'Clouds' }],
    wind: { speed: 1.8 },
    visibility: 5000,
    clouds: { all: 90 },
  },
  semarang: {
    name: 'Semarang',
    sys: { country: 'ID', sunrise: 1710892500, sunset: 1710936300 },
    main: { temp: 30, feels_like: 35, humidity: 75, temp_min: 26, temp_max: 32 },
    weather: [{ description: 'Berawan', icon: '03d', main: 'Clouds' }],
    wind: { speed: 3.8 },
    visibility: 7000,
    clouds: { all: 60 },
  },
};

async function getWeatherData(city) {
  const apiKey = process.env.OPENWEATHER_API_KEY;

  // Jika API key tersedia, fetch dari OpenWeatherMap
  if (apiKey && apiKey !== 'your_api_key_here') {
    const res = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)},ID&appid=${apiKey}&units=metric&lang=id`,
      { cache: 'no-store' } // SSR: tidak di-cache
    );

    if (!res.ok) {
      throw new Error(`Kota "${city}" tidak ditemukan di database cuaca kami.`);
    }

    return res.json();
  }

  // Fallback: gunakan mock data
  const key = city.toLowerCase().replace(/\s+/g, '');
  const mockKey = Object.keys(MOCK_DATA).find(
    (k) => k.includes(key) || key.includes(k)
  );

  if (!mockKey) {
    throw new Error(`Kota "${city}" tidak ditemukan. Coba: Jakarta, Surabaya, Yogyakarta, Bandung, atau Semarang.`);
  }

  // Simulate network delay
  await new Promise((r) => setTimeout(r, 500));
  return MOCK_DATA[mockKey];
}

function WeatherIcon({ condition }) {
  const icons = {
    Clear: '☀️',
    Clouds: '⛅',
    Rain: '🌧️',
    Drizzle: '🌦️',
    Thunderstorm: '⛈️',
    Snow: '❄️',
    Mist: '🌫️',
    Fog: '🌫️',
    Haze: '🌁',
  };
  return <span className="text-6xl">{icons[condition] || '🌡️'}</span>;
}

function getMudikAdvice(weather) {
  const main = weather.weather[0].main;
  const temp = weather.main.temp;
  const visibility = weather.visibility;

  if (main === 'Thunderstorm')
    return { text: 'Tunda perjalanan! Badai petir berbahaya untuk berkendara.', color: 'red', icon: '🚫' };
  if (main === 'Rain' || main === 'Drizzle')
    return { text: 'Hati-hati! Hujan membuat jalan licin. Kurangi kecepatan.', color: 'yellow', icon: '⚠️' };
  if (visibility < 3000)
    return { text: 'Jarak pandang rendah! Nyalakan lampu kendaraan.', color: 'yellow', icon: '⚠️' };
  if (temp > 35)
    return { text: 'Cuaca sangat panas. Pastikan AC kendaraan berfungsi baik.', color: 'orange', icon: '🌡️' };
  if (main === 'Clear' || main === 'Clouds')
    return { text: 'Kondisi ideal untuk mudik! Perjalanan aman dan nyaman.', color: 'green', icon: '✅' };
  return { text: 'Pantau kondisi cuaca secara berkala selama perjalanan.', color: 'gray', icon: 'ℹ️' };
}

const POPULAR_CITIES = ['Jakarta', 'Surabaya', 'Yogyakarta', 'Bandung', 'Semarang'];

async function WeatherContent({ city }) {
  const data = await getWeatherData(city);
  const advice = getMudikAdvice(data);

  const adviceColors = {
    red: 'border-red-500/30 bg-red-500/5 text-red-400',
    yellow: 'border-yellow-500/30 bg-yellow-500/5 text-yellow-400',
    orange: 'border-orange-500/30 bg-orange-500/5 text-orange-400',
    green: 'border-emerald-500/30 bg-emerald-500/5 text-emerald-400',
    gray: 'border-gray-500/30 bg-gray-500/5 text-gray-400',
  };

  return (
    <div className="space-y-6">
      {/* Main weather card */}
      <div className="bg-white dark:bg-[#161b22] rounded-2xl border border-gray-200 dark:border-gray-800 shadow-xl overflow-hidden">
        {/* Top gradient banner */}
        <div className="relative p-8 bg-gradient-to-br from-blue-600/10 via-sky-500/5 to-transparent">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="text-xs font-mono text-gray-500 dark:text-gray-500 bg-gray-100 dark:bg-gray-800 px-2 py-0.5 rounded">
                  {data.sys.country}
                </span>
                <span className="text-xs font-mono text-gray-400 dark:text-gray-600">
                  {new Date().toLocaleString('id-ID', { dateStyle: 'full', timeStyle: 'short' })}
                </span>
              </div>
              <h2
                className="text-3xl sm:text-4xl font-black text-gray-900 dark:text-white mb-2"
                style={{ fontFamily: 'Cinzel, serif' }}
              >
                {data.name}
              </h2>
              <p className="text-gray-500 dark:text-gray-400 capitalize">{data.weather[0].description}</p>
            </div>

            <div className="text-right">
              <WeatherIcon condition={data.weather[0].main} />
              <div className="mt-2">
                <span
                  className="text-5xl font-bold text-gray-900 dark:text-white"
                  style={{ fontFamily: 'JetBrains Mono, monospace' }}
                >
                  {Math.round(data.main.temp)}°
                </span>
                <span className="text-xl text-gray-400 dark:text-gray-500">C</span>
              </div>
            </div>
          </div>
        </div>

        {/* Stats grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 divide-x divide-y divide-gray-100 dark:divide-gray-800 border-t border-gray-100 dark:border-gray-800">
          {[
            { label: 'Terasa Seperti', value: `${Math.round(data.main.feels_like)}°C`, icon: '🌡️' },
            { label: 'Kelembapan', value: `${data.main.humidity}%`, icon: '💧' },
            { label: 'Kecepatan Angin', value: `${data.wind.speed} m/s`, icon: '💨' },
            { label: 'Jarak Pandang', value: `${(data.visibility / 1000).toFixed(1)} km`, icon: '👁️' },
          ].map((stat) => (
            <div key={stat.label} className="p-4 sm:p-5 text-center">
              <div className="text-2xl mb-1">{stat.icon}</div>
              <div className="text-sm sm:text-base font-semibold text-gray-900 dark:text-white font-mono">
                {stat.value}
              </div>
              <div className="text-xs text-gray-500 dark:text-gray-500 mt-0.5">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Mudik advice banner */}
      <div className={`flex items-start gap-3 p-4 rounded-xl border ${adviceColors[advice.color]}`}>
        <span className="text-xl mt-0.5">{advice.icon}</span>
        <div>
          <p className="font-semibold text-sm mb-0.5">Rekomendasi Mudik</p>
          <p className="text-sm opacity-90">{advice.text}</p>
        </div>
      </div>

      {/* Mock data notice if no API key */}
      {(!process.env.OPENWEATHER_API_KEY || process.env.OPENWEATHER_API_KEY === 'your_api_key_here') && (
        <div className="flex items-center gap-2 p-3 rounded-lg bg-amber-500/5 border border-amber-500/20 text-amber-500/70 text-xs font-mono">
          <span>⚠️</span>
          <span>
            Menggunakan data simulasi. Tambahkan OPENWEATHER_API_KEY di .env.local untuk data real-time.
          </span>
        </div>
      )}
    </div>
  );
}

export default async function WeatherPage({ searchParams }) {
  const city = searchParams?.city || 'Jakarta';

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-[#0d1117]">
      <div
        className="relative bg-gradient-to-b from-blue-600/5 to-transparent"
        style={{
          backgroundImage:
            'linear-gradient(rgba(59,130,246,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(59,130,246,0.04) 1px, transparent 1px)',
          backgroundSize: '40px 40px',
        }}
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          {/* Page header */}
          <div className="mb-8">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-blue-500/30 bg-blue-500/5 text-blue-500 text-xs font-mono mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse" />
              SSR — Server-Side Rendered
            </div>
            <h1
              className="text-3xl sm:text-4xl font-black text-gray-900 dark:text-white mb-2"
              style={{ fontFamily: 'Cinzel, serif' }}
            >
              🌤️ Pantauan Cuaca Mudik
            </h1>
            <p className="text-gray-500 dark:text-gray-400 text-sm">
              Data cuaca real-time untuk jalur mudik Lebaran kamu.
            </p>
          </div>

          {/* Search form */}
          <div className="mb-8">
            <form method="GET" className="flex gap-3">
              <div className="flex-1 relative">
                <svg
                  className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <input
                  type="text"
                  name="city"
                  defaultValue={city}
                  placeholder="Cari kota tujuan mudik..."
                  className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-[#161b22] text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-600 focus:outline-none focus:border-amber-500/50 focus:ring-2 focus:ring-amber-500/10 text-sm transition-all"
                />
              </div>
              <button
                type="submit"
                className="px-6 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-[#0d1117] font-semibold text-sm transition-all duration-200 hover:shadow-lg hover:shadow-amber-500/20 active:scale-95"
              >
                Cek Cuaca
              </button>
            </form>

            {/* Quick city buttons */}
            <div className="flex flex-wrap gap-2 mt-3">
              <span className="text-xs text-gray-400 dark:text-gray-600 font-mono self-center">Populer:</span>
              {POPULAR_CITIES.map((c) => (
                <a
                  key={c}
                  href={`/weather?city=${c}`}
                  className={`px-3 py-1 rounded-lg text-xs font-medium transition-all border ${
                    city.toLowerCase() === c.toLowerCase()
                      ? 'border-amber-500/40 bg-amber-500/10 text-amber-500'
                      : 'border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-400 hover:border-amber-500/30 hover:text-amber-500'
                  }`}
                >
                  {c}
                </a>
              ))}
            </div>
          </div>

          {/* Weather content - SSR */}
          <Suspense
            fallback={
              <div className="bg-white dark:bg-[#161b22] rounded-2xl border border-gray-200 dark:border-gray-800 p-8 animate-pulse">
                <div className="flex items-center justify-between mb-6">
                  <div className="space-y-2">
                    <div className="h-6 w-32 bg-gray-200 dark:bg-gray-700 rounded" />
                    <div className="h-10 w-48 bg-gray-200 dark:bg-gray-700 rounded" />
                  </div>
                  <div className="h-20 w-20 bg-gray-200 dark:bg-gray-700 rounded-full" />
                </div>
                <div className="grid grid-cols-4 gap-4">
                  {[...Array(4)].map((_, i) => (
                    <div key={i} className="h-16 bg-gray-200 dark:bg-gray-700 rounded" />
                  ))}
                </div>
              </div>
            }
          >
            <WeatherContent city={city} />
          </Suspense>
        </div>
      </div>
    </div>
  );
}
