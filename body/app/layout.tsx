import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import ClientScripts from "./ClientScripts";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Body PEAK",
  description: "High-protein recipes and meal prep ideas",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} bg-gray-100 min-h-screen text-zinc-900 dark:text-zinc-50`}>
        <div className="min-h-screen flex flex-col">
          <header className="w-full border-b bg-white/50 dark:bg-black/50">
            <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="font-bold">Body PEAK</span>
              </div>
              <nav className="hidden sm:flex gap-4 text-sm">
                <a href="#" className="hover:underline">Home</a>
                <a href="#recipes" className="hover:underline">Recipes</a>
                <a href="#contact" className="hover:underline">Contact</a>
              </nav>
            </div>
          </header>

          <main className="flex-1 w-full max-w-6xl mx-auto px-4 py-8">{children}</main>

          <footer className="w-full py-6 text-center text-sm text-zinc-600">
            <div className="max-w-6xl mx-auto">© {new Date().getFullYear()} Body PEAK</div>
          </footer>
        </div>
        <ClientScripts />
      </body>
    </html>
  );
}
