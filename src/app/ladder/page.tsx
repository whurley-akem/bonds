"use client";
import { useState, useMemo } from "react";
import { mockBonds } from "@/data/mockBonds";

export default function LadderBuilder() {
  const [amount, setAmount] = useState(100000);
  const [incomeTarget, setIncomeTarget] = useState(500);
  const [incomeFreq] = useState<"monthly" | "quarterly">("monthly");
  const [minRating, setMinRating] = useState("BBB");
  const [bondType, setBondType] = useState<string>("All");

  const ratingOrder = ["AAA", "AA+", "AA", "AA-", "A+", "A", "A-", "BBB+", "BBB", "BBB-", "BB+", "BB", "BB-", "B+", "B", "B-"];

  const ladder = useMemo(() => {
    const minIdx = ratingOrder.indexOf(minRating);
    let eligible = mockBonds.filter((b) => {
      const ri = ratingOrder.indexOf(b.rating);
      return ri >= 0 && ri <= minIdx;
    });
    if (bondType !== "All") eligible = eligible.filter((b) => b.type === bondType);
    eligible = eligible.filter((b) => new Date(b.maturityDate) > new Date("2026-06-01"));
    eligible.sort((a, b) => a.maturityDate.localeCompare(b.maturityDate));
    const years = new Map<number, typeof eligible>();
    for (const bond of eligible) {
      const yr = new Date(bond.maturityDate).getFullYear();
      if (!years.has(yr)) years.set(yr, []);
      years.get(yr)!.push(bond);
    }
    const rungs: { bond: typeof eligible[0]; allocation: number; annualIncome: number }[] = [];
    const sortedYears = Array.from(years.keys()).sort();
    const perRung = amount / Math.min(sortedYears.length, 10);
    for (const yr of sortedYears.slice(0, 10)) {
      const candidates = years.get(yr)!;
      const best = candidates.sort((a, b) => b.ytm - a.ytm)[0];
      const bonds = Math.floor(perRung / best.price * 100 / best.faceValue);
      const annualIncome = bonds * best.faceValue * best.coupon / 100;
      rungs.push({ bond: best, allocation: perRung, annualIncome });
    }
    return rungs;
  }, [amount, minRating, bondType]);

  const totalYield = ladder.length > 0 ? ladder.reduce((s, r) => s + r.bond.ytm, 0) / ladder.length : 0;
  const totalIncome = ladder.reduce((s, r) => s + r.annualIncome, 0);
  const avgDuration = ladder.length > 0 ? ladder.reduce((s, r) => {
    const yrs = (new Date(r.bond.maturityDate).getTime() - Date.now()) / (365.25 * 24 * 60 * 60 * 1000);
    return s + yrs;
  }, 0) / ladder.length : 0;

  return (
    <div>
      <div className="py-16">
        <h1 className="text-3xl md:text-5xl font-bold text-white">
          Ladder <span className="gradient-text">Builder</span>
        </h1>
        <p className="text-lg text-[#94a3b8] mt-3">Auto-generate optimized bond ladders.</p>
      </div>

      <div className="grid grid-cols-4 gap-6 mb-8">
        <div className="card !p-5">
          <label className="text-sm text-[#94a3b8] block mb-2">Investment Amount ($)</label>
          <input type="number" value={amount} onChange={(e) => setAmount(Number(e.target.value))} className="w-full" step="10000" />
        </div>
        <div className="card !p-5">
          <label className="text-sm text-[#94a3b8] block mb-2">Income Target ($/{incomeFreq === "monthly" ? "mo" : "qtr"})</label>
          <input type="number" value={incomeTarget} onChange={(e) => setIncomeTarget(Number(e.target.value))} className="w-full" />
        </div>
        <div className="card !p-5">
          <label className="text-sm text-[#94a3b8] block mb-2">Min Credit Rating</label>
          <select value={minRating} onChange={(e) => setMinRating(e.target.value)} className="w-full">
            {ratingOrder.map((r) => <option key={r}>{r}</option>)}
          </select>
        </div>
        <div className="card !p-5">
          <label className="text-sm text-[#94a3b8] block mb-2">Bond Type</label>
          <select value={bondType} onChange={(e) => setBondType(e.target.value)} className="w-full">
            <option value="All">All Types</option>
            <option>Treasury</option>
            <option>Corporate</option>
            <option>Municipal</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-6 mb-8">
        <div className="card">
          <p className="stat-label">Avg Yield</p>
          <p className="stat-number !text-[#22c55e]" style={{ background: "none", WebkitTextFillColor: "#22c55e" }}>{totalYield.toFixed(2)}%</p>
        </div>
        <div className="card">
          <p className="stat-label">Annual Income</p>
          <p className="stat-number">${totalIncome.toLocaleString(undefined, { maximumFractionDigits: 0 })}</p>
        </div>
        <div className="card">
          <p className="stat-label">Avg Duration</p>
          <p className="stat-number">{avgDuration.toFixed(1)} yrs</p>
        </div>
      </div>

      <div className="card mb-8">
        <h3 className="text-sm font-medium text-[#94a3b8] uppercase tracking-wide mb-6">Ladder Timeline</h3>
        <div className="space-y-3">
          {ladder.map((rung, i) => {
            const yrs = (new Date(rung.bond.maturityDate).getTime() - Date.now()) / (365.25 * 24 * 60 * 60 * 1000);
            const maxYrs = 30;
            const width = Math.min(100, (yrs / maxYrs) * 100);
            return (
              <div key={i} className="flex items-center gap-4">
                <span className="text-sm w-40 truncate text-white/80">{rung.bond.issuer}</span>
                <div className="flex-1 h-8 bg-[#0f0f1a] rounded-full relative overflow-hidden">
                  <div
                    className="h-full rounded-full flex items-center px-3 text-xs font-mono text-white"
                    style={{ width: `${width}%`, background: `linear-gradient(90deg, #6366f1, #8b5cf6)` }}
                  >
                    {rung.bond.maturityDate} · {rung.bond.ytm}%
                  </div>
                </div>
                <span className="text-sm font-mono w-24 text-right text-white/80">${rung.annualIncome.toLocaleString(undefined, { maximumFractionDigits: 0 })}/yr</span>
              </div>
            );
          })}
        </div>
      </div>

      <div className="card !p-0 overflow-hidden">
        <table>
          <thead>
            <tr>
              <th>Rung</th><th>Issuer</th><th>Type</th><th>Coupon</th><th>Maturity</th><th>YTM</th><th>Rating</th><th>Allocation</th><th>Annual Income</th>
            </tr>
          </thead>
          <tbody>
            {ladder.map((rung, i) => (
              <tr key={i}>
                <td className="font-mono">{i + 1}</td>
                <td className="text-white">{rung.bond.issuer}</td>
                <td>{rung.bond.type}</td>
                <td>{rung.bond.coupon}%</td>
                <td>{rung.bond.maturityDate}</td>
                <td className="font-mono text-white">{rung.bond.ytm}%</td>
                <td>{rung.bond.rating}</td>
                <td className="font-mono">${rung.allocation.toLocaleString()}</td>
                <td className="font-mono text-[#22c55e]">${rung.annualIncome.toLocaleString(undefined, { maximumFractionDigits: 0 })}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
