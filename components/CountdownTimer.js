'use client';

import { useState, useEffect } from 'react';

// Tanggal Idul Fitri 1446H — 20 Maret 2026 (perkiraan)
// Ganti tanggal ini sesuai keputusan pemerintah
const LEBARAN_DATE = new Date('2026-03-20T00:00:00');

function TimeUnit({ value, label }) {
  return (
    <div className="flex flex-col items-center group">
      <div className="relative">
        {/* Background glow */}
        <div className="absolute inset-0 bg-amber-500/5 rounded-xl blur-xl group-hover:bg-amber-500/10 transition-all duration-300" />

        {/* Main digit card */}
        <div className="relative min-w-[80px] sm:min-w-[100px] lg:min-w-[120px] bg-white dark:bg-[#161b22] border border-gray-200 dark:border-gray-700 rounded-xl p-4 sm:p-5 lg:p-6 shadow-lg group-hover:border-amber-500/40 transition-all duration-300">
          {/* Inner highlight */}
          <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-amber-500/30 to-transparent" />

          <span
            className="block text-3xl sm:text-4xl lg:text-5xl font-bold text-center text-amber-500 tabular-nums leading-none"
            style={{
              fontFamily: 'JetBrains Mono, monospace',
              textShadow: '0 0 20px rgba(245,158,11,0.4)',
            }}
          >
            {String(value).padStart(2, '0')}
          </span>

          {/* Bottom shine */}
          <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-gray-300 dark:via-gray-700 to-transparent" />
        </div>
      </div>

      <span
        className="mt-2 text-[10px] sm:text-xs font-mono uppercase tracking-[0.2em] text-gray-500 dark:text-gray-500"
        style={{ fontFamily: 'JetBrains Mono, monospace' }}
      >
        {label}
      </span>
    </div>
  );
}

export default function CountdownTimer() {
  const [timeLeft, setTimeLeft] = useState(null);
  const [isExpired, setIsExpired] = useState(false);

  useEffect(() => {
    const calculate = () => {
      const now = new Date();
      const diff = LEBARAN_DATE.getTime() - now.getTime();

      if (diff <= 0) {
        setIsExpired(true);
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
        return;
      }

      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor(
        (diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60),
      );
      const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((diff % (1000 * 60)) / 1000);

      setTimeLeft({ days, hours, minutes, seconds });
    };

    calculate();
    const interval = setInterval(calculate, 1000);
    return () => clearInterval(interval);
  }, []);

  // Progress 0% → 100%: dihitung dari awal Ramadan 1446H (19 Feb 2026) sampai Lebaran (20 Mar 2026)
  // Semakin mendekati Lebaran, bar semakin PENUH
  const RAMADAN_START = new Date("2026-02-19T00:00:00");
  const totalDuration = LEBARAN_DATE.getTime() - RAMADAN_START.getTime();
  const elapsed = Date.now() - RAMADAN_START.getTime();
  const progress = Math.max(0, Math.min(100, (elapsed / totalDuration) * 100));

  if (!timeLeft) {
    return (
      <div className="flex justify-center items-center py-12">
        <div className="flex gap-2">
          {[...Array(4)].map((_, i) => (
            <div
              key={i}
              className="w-24 h-20 bg-gray-100 dark:bg-gray-800 rounded-xl animate-pulse"
              style={{ animationDelay: `${i * 0.1}s` }}
            />
          ))}
        </div>
      </div>
    );
  }

  if (isExpired) {
    return (
      <div className="text-center py-12">
        <div className="text-6xl mb-4">🎉</div>
        <h2
          className="text-3xl font-bold text-amber-500 mb-2"
          style={{ fontFamily: "Cinzel, serif" }}
        >
          SELAMAT LEBARAN!
        </h2>
        <p className="text-gray-500 dark:text-gray-400">
          Taqabbalallahu Minna Wa Minkum
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Timer display */}
      <div className="flex flex-wrap justify-center gap-3 sm:gap-4">
        <TimeUnit value={timeLeft.days} label="Hari" />
        <div className="flex items-center justify-center text-amber-500/60 text-2xl font-mono mt-1 sm:mt-2">
          :
        </div>
        <TimeUnit value={timeLeft.hours} label="Jam" />
        <div className="flex items-center justify-center text-amber-500/60 text-2xl font-mono mt-1 sm:mt-2">
          :
        </div>
        <TimeUnit value={timeLeft.minutes} label="Menit" />
        <div className="flex items-center justify-center text-amber-500/60 text-2xl font-mono mt-1 sm:mt-2">
          :
        </div>
        <TimeUnit value={timeLeft.seconds} label="Detik" />
      </div>

      {/* Progress bar */}
      <div className="space-y-1">
        <div className="flex justify-between text-xs text-gray-500 dark:text-gray-500 font-mono">
          <span>Progress menuju Lebaran</span>
          <span>{progress.toFixed(1)}%</span>
        </div>
        <div className="h-1.5 bg-gray-200 dark:bg-gray-800 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-amber-600 to-amber-400 rounded-full transition-all duration-1000"
            style={{ width: `${progress}%` }}
          />
        </div>
        <p className="text-xs text-center text-gray-400 dark:text-gray-600 font-mono mt-2">
          Target: Idul Fitri 1446H — 20 Maret 2026
        </p>
      </div>
    </div>
  );
}
