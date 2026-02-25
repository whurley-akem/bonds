import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";

export const metadata: Metadata = {
  title: "Bonds — Bond Analytics",
  description: "Democratized bond analytics platform",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen">
        <Navbar />
        <main className="pt-24 max-w-7xl mx-auto px-6 pb-16">{children}</main>
        <footer className="border-t border-white/5 mt-16">
          <div className="max-w-7xl mx-auto px-6 py-12 flex items-center justify-between text-sm text-[#6b7280]">
            <p>© 2026 Bonds. Democratized bond analytics.</p>
            <div className="flex gap-6">
              <a href="#" className="hover:text-white transition-colors">Terms</a>
              <a href="#" className="hover:text-white transition-colors">Privacy</a>
              <a href="#" className="hover:text-white transition-colors">Docs</a>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
