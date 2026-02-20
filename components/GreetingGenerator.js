'use client';

import { useState } from 'react';

const GREETINGS = [
  {
    text: "Minal Aidin Wal Faizin, mohon maaf lahir dan batin. Semoga Lebaran ini membawa kebahagiaan dan keberkahan untuk kita semua. Selamat Idul Fitri 1446H! 🌙✨",
    author: "Klasik Formal",
  },
  {
    text: "Taqabbalallahu Minna Wa Minkum, semoga Allah menerima amal ibadah kita. Selamat Hari Raya Idul Fitri! Maafkan segala salah dan khilafku ya. 🕌🌺",
    author: "Doa & Harap",
  },
  {
    text: "Lebaran tiba, hati bersuka cita. Takbir berkumandang, dosa pun tersucikan. Selamat Idul Fitri! Mohon maaf atas segala kesalahan, baik sengaja maupun tidak. 🎊",
    author: "Puitis",
  },
  {
    text: "Happy Eid Mubarak! 🌙⭐ Semoga hari kemenangan ini jadi momentum untuk jadi versi terbaik diri kita. Maaf ya kalau ada kata-kata atau sikapku yang nyakitin!",
    author: "Gaul & Modern",
  },
  {
    text: "Allahu Akbar, Allahu Akbar, Laa ilaaha illallahu wallahu akbar! Selamat merayakan kemenangan setelah sebulan berpuasa. Minal Aidin, mohon maaf lahir batin! 🕌",
    author: "Islami",
  },
  {
    text: "Di balik ketupat yang tersaji, di balik opor yang harum mewangi — ada doa agar kita semua kembali fitri. Selamat Idul Fitri, salam rindu dari jauh! 🍛❤️",
    author: "Nostalgia Kampung",
  },
  {
    text: "Ramadhan berlalu, Syawal tiba membawa cahaya baru. Semoga amalan kita diterima dan dosa-dosa kita diampuni. Mohon maaf lahir dan batin, Selamat Lebaran! ✨",
    author: "Reflektif",
  },
  {
    text: "Ping! 🔔 Notif Lebaran masuk: Taqabbalallahu minna wa minkum. Semoga kita ketemu lagi Ramadhan tahun depan. Maafin error-error yang aku buat ya! 🤝",
    author: "Tech Edition",
  },
];

export default function GreetingGenerator() {
  const [current, setCurrent] = useState(GREETINGS[0]);
  const [isLoading, setIsLoading] = useState(false);
  const [copyStatus, setCopyStatus] = useState('idle'); // 'idle' | 'copied' | 'error'
  const [lastIndex, setLastIndex] = useState(0);

  const generate = () => {
    setIsLoading(true);
    // Simulate async operation + prevent same greeting
    setTimeout(() => {
      let newIndex;
      do {
        newIndex = Math.floor(Math.random() * GREETINGS.length);
      } while (newIndex === lastIndex && GREETINGS.length > 1);

      setCurrent(GREETINGS[newIndex]);
      setLastIndex(newIndex);
      setCopyStatus('idle');
      setIsLoading(false);
    }, 600);
  };

  const copyToClipboard = async () => {
    try {
      if (!navigator.clipboard) {
        throw new Error('Clipboard API tidak tersedia di browser ini.');
      }
      await navigator.clipboard.writeText(current.text);
      setCopyStatus('copied');
      setTimeout(() => setCopyStatus('idle'), 2500);
    } catch (err) {
      console.error('Copy failed:', err);
      setCopyStatus('error');
      setTimeout(() => setCopyStatus('idle'), 3000);
    }
  };

  return (
    <div className="space-y-4">
      {/* Greeting card */}
      <div className="relative min-h-[130px] p-5 rounded-xl bg-gradient-to-br from-amber-500/5 to-emerald-500/5 border border-amber-500/20 dark:border-amber-500/10 overflow-hidden">
        {/* Decorative corner */}
        <div className="absolute top-0 right-0 w-16 h-16 opacity-10">
          <div className="text-4xl">🌙</div>
        </div>

        {isLoading ? (
          <div className="flex items-center justify-center h-20">
            <div className="flex gap-1.5">
              {[...Array(3)].map((_, i) => (
                <div
                  key={i}
                  className="w-2 h-2 bg-amber-500 rounded-full animate-bounce"
                  style={{ animationDelay: `${i * 0.15}s` }}
                />
              ))}
            </div>
          </div>
        ) : (
          <div>
            <p className="text-gray-700 dark:text-gray-300 text-sm leading-relaxed">
              {current.text}
            </p>
            <div className="mt-3 flex items-center gap-2">
              <div className="h-px flex-1 bg-gray-200 dark:bg-gray-700" />
              <span className="text-xs font-mono text-amber-500/70 whitespace-nowrap">
                # {current.author}
              </span>
            </div>
          </div>
        )}
      </div>

      {/* Error message */}
      {copyStatus === 'error' && (
        <div className="flex items-center gap-2 px-4 py-2.5 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 text-sm">
          <span>⚠️</span>
          <span>Gagal menyalin! Coba salin manual atau gunakan browser lain.</span>
        </div>
      )}

      {/* Action buttons */}
      <div className="flex gap-3">
        <button
          onClick={generate}
          disabled={isLoading}
          className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-amber-500 hover:bg-amber-400 disabled:opacity-50 disabled:cursor-not-allowed text-[#0d1117] font-semibold text-sm transition-all duration-200 hover:shadow-lg hover:shadow-amber-500/20 active:scale-95"
        >
          {isLoading ? (
            <>
              <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
              </svg>
              Generating...
            </>
          ) : (
            <>
              <span>🎲</span>
              Generate Ucapan
            </>
          )}
        </button>

        <button
          onClick={copyToClipboard}
          disabled={isLoading || copyStatus === 'copied'}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-lg border font-semibold text-sm transition-all duration-200 active:scale-95 ${
            copyStatus === 'copied'
              ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-400'
              : copyStatus === 'error'
              ? 'border-red-500/40 bg-red-500/10 text-red-400'
              : 'border-gray-300 dark:border-gray-700 text-gray-700 dark:text-gray-300 hover:border-amber-500/50 hover:text-amber-500'
          } disabled:cursor-not-allowed`}
        >
          {copyStatus === 'copied' ? (
            <>
              <svg className="w-4 h-4 checkmark-anim" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
              </svg>
              Tersalin!
            </>
          ) : (
            <>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
              </svg>
              Salin
            </>
          )}
        </button>
      </div>

      {/* Counter */}
      <p className="text-xs text-center text-gray-400 dark:text-gray-600 font-mono">
        {GREETINGS.length} ucapan tersedia • {lastIndex + 1}/{GREETINGS.length} dipilih
      </p>
    </div>
  );
}
