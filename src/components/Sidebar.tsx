"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

const nav = [
  { href: "/", label: "Dashboard", icon: "📊" },
  { href: "/screener", label: "Screener", icon: "🔍" },
  { href: "/yield-curve", label: "Yield Curve", icon: "📈" },
  { href: "/calculator", label: "Calculator", icon: "🧮" },
  { href: "/cashflow", label: "Cash Flow", icon: "💰" },
  { href: "/ladder", label: "Ladder Builder", icon: "🪜" },
  { href: "/simulator", label: "Simulator", icon: "⚖️" },
  { href: "/pricing", label: "Pricing", icon: "💎" },
];

export default function Sidebar() {
  const pathname = usePathname();
  const today = new Date().toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric", year: "numeric" });

  return (
    <aside className="fixed left-0 top-0 h-screen w-60 bg-[#111827] border-r border-[#2a2f3e] flex flex-col z-50">
      <div className="p-5 border-b border-[#2a2f3e]">
        <h1 className="text-xl font-bold tracking-tight">
          <span className="text-[#3b82f6]">Bonds</span>
        </h1>
        <p className="text-xs text-[#94a3b8] mt-1">{today}</p>
      </div>
      <nav className="flex-1 py-4 space-y-1 px-3">
        {nav.map((item) => {
          const active = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-colors ${
                active
                  ? "bg-[#3b82f6]/15 text-[#3b82f6]"
                  : "text-[#94a3b8] hover:text-white hover:bg-white/5"
              }`}
            >
              <span className="text-base">{item.icon}</span>
              {item.label}
            </Link>
          );
        })}
      </nav>
      <div className="p-4 border-t border-[#2a2f3e] text-xs text-[#94a3b8]">
        Bond Analytics v1.0
      </div>
    </aside>
  );
}
