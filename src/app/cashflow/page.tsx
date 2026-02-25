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
          flows.push({
            date: couponDate.toISOString().split("T")[0],
            month: couponDate.toLocaleDateString("en-US", { year: "numeric", month: "short" }),
            issuer: pos.issuer,
            type: "coupon",
            amount: couponAmt,
            rating: pos.rating,
            bondType: pos.type,
          });
        }
        const nextDate = new Date(couponDate);
        nextDate.setMonth(nextDate.getMonth() + 12 / pos.frequency);
        couponDate = nextDate;
      }
    }

    if (maturity >= now && maturity <= end) {
      flows.push({
        date: maturity.toISOString().split("T")[0],
        month: maturity.toLocaleDateString("en-US", { year: "numeric", month: "short" }),
        issuer: pos.issuer,
        type: "principal",
        amount: pos.faceValue * pos.quantity,
        rating: pos.rating,
        bondType: pos.type,
      });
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
    <div className="space-y-6">
      <h2 className="text-2xl font-bold">Cash-Flow Calendar</h2>

      <div className="grid grid-cols-3 gap-4">
        <div className="bg-[#1a1f2e] border border-[#2a2f3e] rounded-xl p-5">
          <p className="text-sm text-[#94a3b8]">Total Projected Income</p>
          <p className="text-2xl font-bold text-[#22c55e] mt-1">${totalIncome.toLocaleString(undefined, { maximumFractionDigits: 0 })}</p>
        </div>
        <div className="bg-[#1a1f2e] border border-[#2a2f3e] rounded-xl p-5">
          <p className="text-sm text-[#94a3b8]">Income at Risk</p>
          <p className="text-2xl font-bold text-[#ef4444] mt-1">${atRisk.toLocaleString(undefined, { maximumFractionDigits: 0 })}</p>
          <p className="text-xs text-[#94a3b8] mt-1">From BB+ and below rated bonds</p>
        </div>
        <div className="bg-[#1a1f2e] border border-[#2a2f3e] rounded-xl p-5">
          <p className="text-sm text-[#94a3b8]">Positions</p>
          <p className="text-2xl font-bold mt-1">{samplePortfolio.length}</p>
        </div>
      </div>

      <div className="flex gap-2">
        {(["monthly", "quarterly", "annual"] as const).map((v) => (
          <button key={v} onClick={() => setView(v)}
            className={`px-4 py-2 rounded-lg text-sm border transition-colors capitalize ${view === v ? "border-[#3b82f6] bg-[#3b82f6]/15 text-white" : "border-[#2a2f3e] text-[#94a3b8]"}`}>
            {v}
          </button>
        ))}
      </div>

      <div className="space-y-4">
        {Array.from(grouped.entries()).map(([period, pFlows]) => {
          const couponTotal = pFlows.filter((f) => f.type === "coupon").reduce((s, f) => s + f.amount, 0);
          const principalTotal = pFlows.filter((f) => f.type === "principal").reduce((s, f) => s + f.amount, 0);
          return (
            <div key={period} className="bg-[#1a1f2e] border border-[#2a2f3e] rounded-xl p-4">
              <div className="flex justify-between items-center mb-3">
                <h3 className="font-medium">{period}</h3>
                <div className="flex gap-4 text-sm">
                  {couponTotal > 0 && <span className="text-[#22c55e]">Coupons: ${couponTotal.toLocaleString(undefined, { maximumFractionDigits: 0 })}</span>}
                  {principalTotal > 0 && <span className="text-[#3b82f6]">Principal: ${principalTotal.toLocaleString(undefined, { maximumFractionDigits: 0 })}</span>}
                </div>
              </div>
              <div className="space-y-1">
                {pFlows.map((f, i) => (
                  <div key={i} className="flex items-center justify-between text-sm py-1">
                    <div className="flex items-center gap-3">
                      <span className="text-xs text-[#94a3b8] w-24">{f.date}</span>
                      <span className={`text-xs px-2 py-0.5 rounded-full ${f.type === "coupon" ? "bg-[#22c55e]/20 text-[#22c55e]" : "bg-[#3b82f6]/20 text-[#3b82f6]"}`}>{f.type}</span>
                      <span className="truncate max-w-[200px]">{f.issuer}</span>
                      {ratingRisk(f.rating) === "high" && <span className="text-xs px-2 py-0.5 rounded-full bg-[#ef4444]/20 text-[#ef4444]">⚠ High Risk</span>}
                      {ratingRisk(f.rating) === "medium" && <span className="text-xs px-2 py-0.5 rounded-full bg-[#f59e0b]/20 text-[#f59e0b]">⚡ Medium</span>}
                    </div>
                    <span className="font-mono">${f.amount.toLocaleString(undefined, { maximumFractionDigits: 0 })}</span>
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
