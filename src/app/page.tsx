import Link from "next/link";
import { mockBonds } from "@/data/mockBonds";
import { yieldCurves } from "@/data/yieldCurveData";

const currentCurve = yieldCurves[0];
const keyRates = currentCurve.data.filter((d) =>
  ["2Y", "5Y", "10Y", "30Y"].includes(d.tenor)
);

const topMovers = [
  { issuer: "Lumen Tech 7.60% 2028", change: -2.35, price: 95.42, rating: "B" },
  { issuer: "Ford Motor 6.10% 2032", change: -1.12, price: 98.15, rating: "BB+" },
  { issuer: "Illinois GO 5.75% 2033", change: -0.85, price: 107.25, rating: "BBB+" },
  { issuer: "Apple Inc 3.85% 2028", change: +0.45, price: 98.45, rating: "AA+" },
  { issuer: "California GO 5.00% 2034", change: +0.72, price: 108.75, rating: "AA-" },
  { issuer: "US Treasury 4.75% 2044", change: +0.38, price: 101.25, rating: "AAA" },
];

const tools = [
  { href: "/screener", label: "Bond Screener", desc: "Filter & search 50+ bonds", icon: "🔍" },
  { href: "/yield-curve", label: "Yield Curve", desc: "Interactive Treasury curves", icon: "📈" },
  { href: "/calculator", label: "Bond Calculator", desc: "YTM, duration, convexity", icon: "🧮" },
  { href: "/cashflow", label: "Cash-Flow Calendar", desc: "Portfolio income timeline", icon: "💰" },
  { href: "/ladder", label: "Ladder Builder", desc: "Auto-generate bond ladders", icon: "🪜" },
  { href: "/simulator", label: "ETF vs Bonds", desc: "Compare strategies", icon: "⚖️" },
];

export default function Dashboard() {
  const treasuryCount = mockBonds.filter((b) => b.type === "Treasury").length;
  const corpCount = mockBonds.filter((b) => b.type === "Corporate").length;
  const muniCount = mockBonds.filter((b) => b.type === "Municipal").length;

  return (
    <div className="relative">
      {/* Glow orbs */}
      <div className="glow-orb w-96 h-96 bg-[#6366f1] -top-20 -left-40" />
      <div className="glow-orb w-80 h-80 bg-[#8b5cf6] top-40 -right-20" />
      <div className="glow-orb w-64 h-64 bg-[#14b8a6] bottom-20 left-1/3" />

      {/* Hero */}
      <div className="py-16 relative">
        <h1 className="text-3xl md:text-5xl font-bold text-white">
          Market <span className="gradient-text">Overview</span>
        </h1>
        <p className="text-lg text-[#94a3b8] mt-3">Real-time Treasury rates, spreads, and bond analytics.</p>
      </div>

      {/* Key Rates */}
      <div className="grid grid-cols-4 gap-6 mb-12">
        {keyRates.map((r) => (
          <div key={r.tenor} className="card">
            <p className="stat-label">UST {r.tenor}</p>
            <p className="stat-number">{r.rate.toFixed(2)}%</p>
            <p className="text-xs text-[#22c55e] mt-2">▲ {(Math.random() * 5 - 2).toFixed(1)} bps</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-3 gap-6 mb-16">
        {/* Credit Spreads */}
        <div className="card">
          <h3 className="text-sm font-medium text-[#94a3b8] mb-6 uppercase tracking-wide">Credit Spreads</h3>
          <div className="space-y-4">
            {[
              { label: "IG (A-rated)", spread: 85, change: -2 },
              { label: "BBB", spread: 142, change: +3 },
              { label: "High Yield", spread: 325, change: +8 },
              { label: "Muni/Treasury", spread: -65, change: -1 },
            ].map((s) => (
              <div key={s.label} className="flex justify-between items-center">
                <span className="text-sm text-white/80">{s.label}</span>
                <div className="text-right">
                  <span className="font-mono text-white">{s.spread} bps</span>
                  <span className={`ml-2 text-xs ${s.change > 0 ? "text-[#fb2c36]" : "text-[#22c55e]"}`}>
                    {s.change > 0 ? "+" : ""}{s.change}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bond Universe */}
        <div className="card">
          <h3 className="text-sm font-medium text-[#94a3b8] mb-6 uppercase tracking-wide">Bond Universe</h3>
          <div className="space-y-4">
            <div className="flex justify-between"><span className="text-sm text-white/80">Treasuries</span><span className="font-mono text-white">{treasuryCount}</span></div>
            <div className="flex justify-between"><span className="text-sm text-white/80">Corporate</span><span className="font-mono text-white">{corpCount}</span></div>
            <div className="flex justify-between"><span className="text-sm text-white/80">Municipal</span><span className="font-mono text-white">{muniCount}</span></div>
            <div className="flex justify-between border-t border-white/5 pt-3"><span className="text-sm font-medium text-white">Total</span><span className="font-mono font-medium text-white">{mockBonds.length}</span></div>
          </div>
        </div>

        {/* Top Movers */}
        <div className="card">
          <h3 className="text-sm font-medium text-[#94a3b8] mb-6 uppercase tracking-wide">Top Movers</h3>
          <div className="space-y-3">
            {topMovers.map((m) => (
              <div key={m.issuer} className="flex justify-between items-center text-sm">
                <span className="truncate max-w-[180px] text-white/80">{m.issuer}</span>
                <span className={`font-mono ${m.change > 0 ? "text-[#22c55e]" : "text-[#fb2c36]"}`}>
                  {m.change > 0 ? "+" : ""}{m.change.toFixed(2)}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Tools */}
      <div className="py-16">
        <h2 className="text-2xl font-bold text-white mb-2">
          Analytics <span className="gradient-text">Tools</span>
        </h2>
        <p className="text-[#94a3b8] mb-8">Everything you need for bond analysis.</p>
        <div className="grid grid-cols-3 gap-6">
          {tools.map((t) => (
            <Link key={t.href} href={t.href} className="card hover:border-[#8b5cf6]/30 transition-all group">
              <div className="flex items-center gap-3 mb-3">
                <span className="text-2xl">{t.icon}</span>
                <span className="font-medium text-white group-hover:text-white transition-colors">{t.label}</span>
              </div>
              <p className="text-sm text-[#94a3b8]">{t.desc}</p>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
