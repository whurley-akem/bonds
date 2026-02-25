import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Akem Bonds — Democratized Bond Analytics",
  description: "Institutional-grade bond analytics for everyone. Yield curves, screener, ladder builder, and more.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.variable} font-sans antialiased min-h-screen`}>
        <Navbar />
        <main className="pt-24 max-w-7xl mx-auto px-6 pb-16">{children}</main>
        <footer className="border-t border-white/5 mt-16 bg-[#080810]">
          <div className="max-w-7xl mx-auto px-6 py-16">
            <div className="flex flex-col md:flex-row md:justify-between gap-8 mb-12">
              <div>
                <span className="gradient-text text-xl font-bold">Akem Bonds</span>
                <p className="text-sm text-[#94a3b8] mt-2">Democratized bond analytics.</p>
              </div>
              <div className="flex gap-16">
                <div>
                  <h4 className="text-sm font-semibold text-white mb-4">Product</h4>
                  <div className="flex flex-col gap-2">
                    <a href="/screener" className="text-sm text-[#94a3b8] hover:text-white transition-colors">Screener</a>
                    <a href="/yield-curve" className="text-sm text-[#94a3b8] hover:text-white transition-colors">Yield Curve</a>
                    <a href="/calculator" className="text-sm text-[#94a3b8] hover:text-white transition-colors">Calculator</a>
                    <a href="/ladder" className="text-sm text-[#94a3b8] hover:text-white transition-colors">Ladder Builder</a>
                  </div>
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-white mb-4">Company</h4>
                  <div className="flex flex-col gap-2">
                    <a href="https://akem.com" className="text-sm text-[#94a3b8] hover:text-white transition-colors">Akem.com</a>
                    <a href="https://x.com/akemgtfm" target="_blank" rel="noopener noreferrer" className="text-sm text-[#94a3b8] hover:text-white transition-colors">Twitter / X</a>
                    <a href="mailto:hello@akem.com" className="text-sm text-[#94a3b8] hover:text-white transition-colors">Contact</a>
                  </div>
                </div>
              </div>
            </div>
            <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
              <p className="text-xs text-[#94a3b8]">© 2026 Akem Inc. All rights reserved.</p>
              <div className="flex gap-6">
                <a href="#" className="text-xs text-[#94a3b8] hover:text-white transition-colors">Privacy</a>
                <a href="#" className="text-xs text-[#94a3b8] hover:text-white transition-colors">Terms</a>
              </div>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
