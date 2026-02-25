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

const Card = ({ title, children, className = "" }: { title: string; children: React.ReactNode; className?: string }) => (
  <div className={`bg-[#1a1f2e] border border-[#2a2f3e] rounded-xl p-5 ${className}`}>
    <h3 className="text-sm font-medium text-[#94a3b8] mb-4 uppercase tracking-wide">{title}</h3>
    {children}
  </div>
);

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
    <div className="space-y-6">
      <h2 className="text-2xl font-bold">Market Overview</h2>

      {/* Key Rates */}
      <div className="grid grid-cols-4 gap-4">
        {keyRates.map((r) => (
          <div key={r.tenor} className="bg-[#1a1f2e] border border-[#2a2f3e] rounded-xl p-5">
            <p className="text-sm text-[#94a3b8]">UST {r.tenor}</p>
            <p className="text-2xl font-bold mt-1">{r.rate.toFixed(2)}%</p>
            <p className="text-xs text-[#22c55e] mt-1">▲ {(Math.random() * 5 - 2).toFixed(1)} bps</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-3 gap-4">
        {/* Credit Spread Snapshot */}
        <Card title="Credit Spreads">
          <div className="space-y-3">
            {[
              { label: "IG (A-rated)", spread: 85, change: -2 },
              { label: "BBB", spread: 142, change: +3 },
              { label: "High Yield", spread: 325, change: +8 },
              { label: "Muni/Treasury", spread: -65, change: -1 },
            ].map((s) => (
              <div key={s.label} className="flex justify-between items-center">
                <span className="text-sm">{s.label}</span>
                <div className="text-right">
                  <span className="font-mono">{s.spread} bps</span>
                  <span className={`ml-2 text-xs ${s.change > 0 ? "text-[#ef4444]" : "text-[#22c55e]"}`}>
                    {s.change > 0 ? "+" : ""}{s.change}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Bond Universe */}
        <Card title="Bond Universe">
          <div className="space-y-3">
            <div className="flex justify-between"><span className="text-sm">Treasuries</span><span className="font-mono">{treasuryCount}</span></div>
            <div className="flex justify-between"><span className="text-sm">Corporate</span><span className="font-mono">{corpCount}</span></div>
            <div className="flex justify-between"><span className="text-sm">Municipal</span><span className="font-mono">{muniCount}</span></div>
            <div className="flex justify-between border-t border-[#2a2f3e] pt-2"><span className="text-sm font-medium">Total</span><span className="font-mono font-medium">{mockBonds.length}</span></div>
          </div>
        </Card>

        {/* Top Movers */}
        <Card title="Top Movers">
          <div className="space-y-2">
            {topMovers.map((m) => (
              <div key={m.issuer} className="flex justify-between items-center text-sm">
                <span className="truncate max-w-[160px]">{m.issuer}</span>
                <span className={`font-mono ${m.change > 0 ? "text-[#22c55e]" : "text-[#ef4444]"}`}>
                  {m.change > 0 ? "+" : ""}{m.change.toFixed(2)}
                </span>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Quick Tools */}
      <h3 className="text-lg font-semibold mt-2">Tools</h3>
      <div className="grid grid-cols-3 gap-4">
        {tools.map((t) => (
          <Link key={t.href} href={t.href} className="bg-[#1a1f2e] border border-[#2a2f3e] rounded-xl p-5 hover:border-[#3b82f6] transition-colors group">
            <div className="flex items-center gap-3 mb-2">
              <span className="text-2xl">{t.icon}</span>
              <span className="font-medium group-hover:text-[#3b82f6] transition-colors">{t.label}</span>
            </div>
            <p className="text-sm text-[#94a3b8]">{t.desc}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
