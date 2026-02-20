#  🕌LebaranDB — Countdown Lebaran ala SteamDB

Aplikasi web hitungan mundur Lebaran dengan desain terinspirasi SteamDB, dibangun menggunakan Next.js 14 (App Router) dan Tailwind CSS.

## ✨ Fitur

| Fitur | Teknologi | Deskripsi |
|-------|-----------|-----------|
| **Dark/Light Mode** | Context API | Toggle tema global dengan persistensi localStorage |
| **Countdown Timer** | CSR (useState, useEffect) | Hitung mundur real-time ke Idul Fitri 1446H |
| **Generator Ucapan** | CSR (useState) | 8 template ucapan dengan loading state & copy |
| **Cuaca Mudik** | SSR | Fetch real-time dari OpenWeatherMap API |
| **Kalkulator Cuti** | SSG | Fetch build-time dari Nager.Date API |
| **Optimasi Gambar** | next/image | Lazy loading & optimasi otomatis |

## 🚀 Cara Instalasi

```bash
# 1. Clone / extract project
cd lebaran-countdown

# 2. Install dependencies
npm install

# 3. Setup API Key (opsional, ada mock data)
cp .env.local.example .env.local
# Edit .env.local dan isi OPENWEATHER_API_KEY

# 4. Jalankan development server
npm run dev
```

Buka http://localhost:3000

## 🌤️ Setup OpenWeatherMap API (Opsional)

Untuk cuaca real-time (bukan mock data):

1. Daftar di https://openweathermap.org/api (gratis)
2. Copy API key kamu
3. Buat file `.env.local`:
   ```
   OPENWEATHER_API_KEY=api_key_kamu_di_sini
   ```
4. Restart dev server

Tanpa API key, aplikasi menggunakan **mock data** untuk kota: Jakarta, Surabaya, Yogyakarta, Bandung, Semarang.

## 📁 Struktur Folder

```
lebaran-countdown/
├── app/
│   ├── layout.js          # Root layout dengan ThemeProvider
│   ├── page.js            # Halaman utama (Countdown + Generator)
│   ├── providers.js        # ThemeProvider (Context API)
│   ├── globals.css         # Global styles + custom fonts
│   ├── weather/
│   │   ├── page.js        # SSR: Cuaca jalur mudik
│   │   ├── loading.js     # Loading UI bawaan Next.js
│   │   └── error.js       # Error handling bawaan Next.js
│   └── cuti/
│       ├── page.js        # SSG: Kalkulator cuti optimal
│       └── loading.js     # Loading UI
├── components/
│   ├── Navbar.js          # Navigation + theme toggle (Client)
│   ├── CountdownTimer.js  # Timer real-time (Client)
│   └── GreetingGenerator.js # Generator ucapan (Client)
├── public/                # Static assets
├── .env.local.example     # Template environment variables
├── next.config.js
├── tailwind.config.js
└── package.json
```

## 🎨 Design System

- **Font**: Cinzel (display), JetBrains Mono (code), Nunito (body)
- **Warna Dark**: `#0d1117` bg, `#161b22` panel, `#f59e0b` gold accent
- **Warna Light**: `#f0f4f8` bg, `#ffffff` panel, `#d97706` gold accent
- **Estetik**: SteamDB dashboard × Islami × Data-forward

## 🔧 Build & Deploy

```bash
npm run build
npm start
```

## 📅 Tanggal Lebaran

Tanggal default: **20 Maret 2026** (Idul Fitri 1446H perkiraan)

Untuk mengubah tanggal, edit baris ini di `components/CountdownTimer.js`:
```js
const LEBARAN_DATE = new Date('2026-03-20T00:00:00');
```
