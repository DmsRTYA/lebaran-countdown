import './globals.css';
import { ThemeProvider } from './providers';
import Navbar from '../components/Navbar';

export const metadata = {
  title: "Lebaran Countdown — SteamDB Style",
  description:
    "Pantau hitungan mundur Lebaran, cuaca mudik, dan kalkulator cuti optimal.",
  icons: {
    icon: "data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22><text y=%22.9em%22 font-size=%2290%22>🕌</text></svg>",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="id" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cinzel:wght@400;700;900&family=JetBrains+Mono:wght@300;400;500;700&family=Nunito:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen transition-colors duration-300 bg-gray-50 dark:bg-[#0d1117] text-gray-900 dark:text-gray-100">
        <ThemeProvider>
          <Navbar />
          <main className="pt-16">
            {children}
          </main>
          <footer className="border-t border-gray-200 dark:border-gray-800 mt-16 py-8 text-center text-sm text-gray-500 dark:text-gray-500">
            <p className="font-mono">
              Made with ❤️ for Lebaran 1446H •{' '}
              <span className="text-amber-500">Taqabbalallahu Minna Wa Minkum</span>
            </p>
          </footer>
        </ThemeProvider>
      </body>
    </html>
  );
}
