"use client";
import { useMemo, useState } from "react";
import { samplePortfolio, PortfolioPosition } from "@/data/samplePortfolio";

interface CashFlow {
  date: string;
  month: string;
  issuer: string;
  type: "coupon" | "principal";
  amount: number;
  rating: string;
  bondType: string;
}

function generateCashFlows(positions: PortfolioPosition[]): CashFlow[] {
  const flows: CashFlow[] = [];
  const now = new Date("2026-02-24");
  const end = new Date("2036-01-01");
  for (const pos of positions) {
    const maturity = new Date(pos.maturityDate);
    const couponAmt = (pos.faceValue * pos.coupon / 100 / pos.frequency) * pos.quantity;
    if (pos.frequency > 0) {
      let couponDate = new Date(pos.firstCouponDate);
      while (couponDate <= end && couponDate <= maturity) {
        if (couponDate >= now) {
          flows.push({ date: couponDate.toISOString().split("T")[0], month: couponDate.toLocaleDateString("en-US", { year: "numeric", month: "short" }), issuer: pos.issuer, type: "coupon", amount: couponAmt, rating: pos.rating, bondType: pos.type });
        }
        const nextDate = new Date(couponDate);
        nextDate.setMonth(nextDate.getMonth() + 12 / pos.frequency);
        couponDate = nextDate;
      }
    }
    if (maturity >= now && maturity <= end) {
      flows.push({ date: maturity.toISOString().split("T")[0], month: maturity.toLocaleDateString("en-US", { year: "numeric", month: "short" }), issuer: pos.issuer, type: "principal", amount: pos.faceValue * pos.quantity, rating: pos.rating, bondType: pos.type });
    }
  }
  return flows.sort((a, b) => a.date.localeCompare(b.date));
}

const ratingRisk = (rating: string) => {
  if (["B", "B+", "B-", "CCC", "CC", "C", "D"].includes(rating)) return "high";
  if (["BB", "BB+", "BB-", "BBB-"].includes(rating)) return "medium";
  return "low";
};

export default function CashFlowPage() {
  const [view, setView] = useState<"monthly" | "quarterly" | "annual">("monthly");
  const flows = useMemo(() => generateCashFlows(samplePortfolio), []);

  const grouped = useMemo(() => {
    const map = new Map<string, CashFlow[]>();
    for (const f of flows) {
      const d = new Date(f.date);
      let key: string;
      if (view === "annual") key = `${d.getFullYear()}`;
      else if (view === "quarterly") key = `${d.getFullYear()} Q${Math.ceil((d.getMonth() + 1) / 3)}`;
      else key = f.month;
      if (!map.has(key)) map.set(key, []);
      map.get(key)!.push(f);
    }
    return map;
  }, [flows, view]);

  const totalIncome = flows.filter((f) => f.type === "coupon").reduce((s, f) => s + f.amount, 0);
  const atRisk = flows.filter((f) => ratingRisk(f.rating) !== "low" && f.type === "coupon").reduce((s, f) => s + f.amount, 0);

  return (
    <div>
      <div className="py-16">
        <h1 className="text-3xl md:text-5xl font-bold text-white">
          Cash-Flow <span className="gradient-text">Calendar</span>
        </h1>
        <p className="text-lg text-[#6b7280] mt-3">Track your portfolio income over time.</p>
      </div>

      <div className="grid grid-cols-3 gap-6 mb-8">
        <div className="card">
          <p className="stat-label">Total Projected Income</p>
          <p className="stat-number !text-[#22c55e]" style={{ background: "none", WebkitTextFillColor: "#22c55e" }}>${totalIncome.toLocaleString(undefined, { maximumFractionDigits: 0 })}</p>
        </div>
        <div className="card">
          <p className="stat-label">Income at Risk</p>
          <p className="stat-number !text-[#ef4444]" style={{ background: "none", WebkitTextFillColor: "#ef4444" }}>${atRisk.toLocaleString(undefined, { maximumFractionDigits: 0 })}</p>
          <p className="text-xs text-[#6b7280] mt-2">From BB+ and below rated bonds</p>
        </div>
        <div className="card">
          <p className="stat-label">Positions</p>
          <p className="stat-number">{samplePortfolio.length}</p>
        </div>
      </div>

      <div className="flex gap-2 mb-8">
        {(["monthly", "quarterly", "annual"] as const).map((v) => (
          <button key={v} onClick={() => setView(v)}
            className={`px-5 py-2 rounded-full text-sm transition-colors capitalize ${view === v ? "bg-gradient-to-r from-[#3b82f6] to-[#8b5cf6] text-white" : "border border-white/10 text-[#6b7280] hover:bg-white/5"}`}>
            {v}
          </button>
        ))}
      </div>

      <div className="space-y-4">
        {Array.from(grouped.entries()).map(([period, pFlows]) => {
          const couponTotal = pFlows.filter((f) => f.type === "coupon").reduce((s, f) => s + f.amount, 0);
          const principalTotal = pFlows.filter((f) => f.type === "principal").reduce((s, f) => s + f.amount, 0);
          return (
            <div key={period} className="card !p-5">
              <div className="flex justify-between items-center mb-4">
                <h3 className="font-medium text-white">{period}</h3>
                <div className="flex gap-4 text-sm">
                  {couponTotal > 0 && <span className="text-[#22c55e]">Coupons: ${couponTotal.toLocaleString(undefined, { maximumFractionDigits: 0 })}</span>}
                  {principalTotal > 0 && <span className="text-[#3b82f6]">Principal: ${principalTotal.toLocaleString(undefined, { maximumFractionDigits: 0 })}</span>}
                </div>
              </div>
              <div className="space-y-1">
                {pFlows.map((f, i) => (
                  <div key={i} className="flex items-center justify-between text-sm py-1.5">
                    <div className="flex items-center gap-3">
                      <span className="text-xs text-[#6b7280] w-24">{f.date}</span>
                      <span className={`text-xs px-2.5 py-0.5 rounded-full ${f.type === "coupon" ? "bg-[#22c55e]/10 text-[#22c55e]" : "bg-[#3b82f6]/10 text-[#3b82f6]"}`}>{f.type}</span>
                      <span className="truncate max-w-[200px] text-white/80">{f.issuer}</span>
                      {ratingRisk(f.rating) === "high" && <span className="text-xs px-2.5 py-0.5 rounded-full bg-[#ef4444]/10 text-[#ef4444]">⚠ High Risk</span>}
                      {ratingRisk(f.rating) === "medium" && <span className="text-xs px-2.5 py-0.5 rounded-full bg-[#f59e0b]/10 text-[#f59e0b]">⚡ Medium</span>}
                    </div>
                    <span className="font-mono text-white">${f.amount.toLocaleString(undefined, { maximumFractionDigits: 0 })}</span>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
