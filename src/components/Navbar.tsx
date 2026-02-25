"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

const nav = [
  { href: "/", label: "Dashboard" },
  { href: "/screener", label: "Screener" },
  { href: "/yield-curve", label: "Yield Curve" },
  { href: "/calculator", label: "Calculator" },
  { href: "/cashflow", label: "Cash Flow" },
  { href: "/ladder", label: "Ladder" },
  { href: "/simulator", label: "Simulator" },
  { href: "/pricing", label: "Pricing" },
];

export default function Navbar() {
  const pathname = usePathname();

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 backdrop-blur-xl bg-[#050508]/80 border-b border-white/5">
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between h-16">
        <Link href="/" className="text-xl font-bold">
          <span className="gradient-text">Bonds</span>
        </Link>
        <div className="flex items-center gap-1">
          {nav.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`px-3 py-1.5 rounded-full text-sm transition-colors ${
                  active
                    ? "bg-white/10 text-white font-medium"
                    : "text-[#6b7280] hover:text-white hover:bg-white/5"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </div>
        <Link href="/pricing" className="btn-primary text-sm">
          Get Started
        </Link>
      </div>
    </nav>
  );
}
