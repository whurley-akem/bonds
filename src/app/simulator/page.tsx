"use client";
import { useState, useMemo } from "react";

interface SimPoint { year: number; etfValue: number; ladderValue: number; etfReturn: number; ladderReturn: number; }

function simulate(initialInvestment: number, rateShockBps: number, years: number): SimPoint[] {
  const points: SimPoint[] = [];
  const etfDuration = 6.5;
  const etfYield = 4.3;
  const ladderYield = 4.45;
  const ladderDuration = 5;
  let etfValue = initialInvestment;
  let ladderValue = initialInvestment;
  for (let y = 0; y <= years; y++) {
    points.push({ year: y, etfValue: Math.round(etfValue), ladderValue: Math.round(ladderValue), etfReturn: ((etfValue - initialInvestment) / initialInvestment) * 100, ladderReturn: ((ladderValue - initialInvestment) / initialInvestment) * 100 });
    if (y === 0) {
      const etfPriceImpact = -etfDuration * (rateShockBps / 100);
      const ladderPriceImpact = -ladderDuration * (rateShockBps / 100);
      etfValue *= (1 + etfPriceImpact / 100);
      ladderValue *= (1 + ladderPriceImpact / 100);
    }
    const etfIncomeRate = etfYield + (rateShockBps / 100) * Math.min(1, y / 5);
    etfValue *= (1 + etfIncomeRate / 100);
    const pullToPar = y > 0 ? (initialInvestment - ladderValue) * (1 / (years - y + 1)) : 0;
    ladderValue += pullToPar;
    ladderValue *= (1 + ladderYield / 100);
  }
  return points;
}

export default function Simulator() {
  const [rateShock, setRateShock] = useState(100);
  const [investment] = useState(100000);
  const [years] = useState(10);
  const data = useMemo(() => simulate(investment, rateShock, years), [investment, rateShock, years]);

  const scenarios = [
    { label: "-50 bps", value: -50 },
    { label: "No Change", value: 0 },
    { label: "+50 bps", value: 50 },
    { label: "+100 bps", value: 100 },
    { label: "+200 bps", value: 200 },
  ];

  const maxVal = Math.max(...data.flatMap((d) => [d.etfValue, d.ladderValue]));
  const minVal = Math.min(...data.flatMap((d) => [d.etfValue, d.ladderValue]));
  const range = maxVal - minVal || 1;

  return (
    <div>
      <div className="py-16">
        <h1 className="text-3xl md:text-5xl font-bold text-white">
          ETF vs Bonds <span className="gradient-text">Simulator</span>
        </h1>
        <p className="text-lg text-[#6b7280] mt-3">Compare BND/AGG-style ETF performance versus a Treasury ladder under different rate scenarios.</p>
      </div>

      <div className="flex gap-3 mb-8">
        {scenarios.map((s) => (
          <button key={s.value} onClick={() => setRateShock(s.value)}
            className={`px-5 py-2 rounded-full text-sm transition-colors ${rateShock === s.value ? "bg-gradient-to-r from-[#3b82f6] to-[#8b5cf6] text-white" : "border border-white/10 text-[#6b7280] hover:bg-white/5"}`}>
            {s.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-3 gap-6 mb-8">
        <div className="card">
          <p className="stat-label">Rate Shock</p>
          <p className="stat-number">{rateShock > 0 ? "+" : ""}{rateShock} bps</p>
        </div>
        <div className="card">
          <p className="stat-label">ETF Final Value</p>
          <p className="stat-number !text-[#f59e0b]" style={{ background: "none", WebkitTextFillColor: "#f59e0b" }}>${data[data.length - 1]?.etfValue.toLocaleString()}</p>
        </div>
        <div className="card">
          <p className="stat-label">Ladder Final Value</p>
          <p className="stat-number">${data[data.length - 1]?.ladderValue.toLocaleString()}</p>
        </div>
      </div>

      <div className="card mb-8">
        <h3 className="text-sm font-medium text-[#6b7280] uppercase tracking-wide mb-6">Portfolio Value Over Time</h3>
        <div className="flex items-end gap-2 h-64">
          {data.map((d) => (
            <div key={d.year} className="flex-1 flex flex-col items-center gap-1">
              <div className="w-full flex gap-0.5 items-end" style={{ height: "220px" }}>
                <div className="flex-1 rounded-t transition-all" style={{ height: `${((d.etfValue - minVal) / range) * 100}%`, background: "#f59e0b" }} />
                <div className="flex-1 rounded-t transition-all" style={{ height: `${((d.ladderValue - minVal) / range) * 100}%`, background: "linear-gradient(to top, #3b82f6, #8b5cf6)" }} />
              </div>
              <span className="text-xs text-[#6b7280]">Y{d.year}</span>
            </div>
          ))}
        </div>
        <div className="flex gap-6 mt-6 justify-center">
          <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-[#f59e0b]" /><span className="text-sm text-[#6b7280]">Bond ETF (BND)</span></div>
          <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-gradient-to-r from-[#3b82f6] to-[#8b5cf6]" /><span className="text-sm text-[#6b7280]">Treasury Ladder</span></div>
        </div>
      </div>

      <div className="card card-featured mb-8">
        <h3 className="gradient-text font-medium mb-3 text-lg">💡 The Certainty Advantage</h3>
        <p className="text-white/80 text-sm leading-relaxed">
          Individual bonds return to par at maturity regardless of rate changes. When rates rise {rateShock > 0 ? `by ${rateShock}bps` : ""}, 
          ETFs suffer permanent NAV loss that takes years to recover through higher reinvestment yields. 
          A bond ladder provides predictable income and guaranteed return of principal — your money comes back on schedule.
        </p>
      </div>

      <div className="card !p-0 overflow-hidden">
        <table>
          <thead>
            <tr><th>Year</th><th>ETF Value</th><th>ETF Return</th><th>Ladder Value</th><th>Ladder Return</th><th>Advantage</th></tr>
          </thead>
          <tbody>
            {data.map((d) => {
              const adv = d.ladderValue - d.etfValue;
              return (
                <tr key={d.year}>
                  <td className="font-mono">{d.year}</td>
                  <td className="font-mono">${d.etfValue.toLocaleString()}</td>
                  <td className={`font-mono ${d.etfReturn >= 0 ? "text-[#22c55e]" : "text-[#ef4444]"}`}>{d.etfReturn.toFixed(1)}%</td>
                  <td className="font-mono">${d.ladderValue.toLocaleString()}</td>
                  <td className={`font-mono ${d.ladderReturn >= 0 ? "text-[#22c55e]" : "text-[#ef4444]"}`}>{d.ladderReturn.toFixed(1)}%</td>
                  <td className={`font-mono ${adv >= 0 ? "text-[#22c55e]" : "text-[#ef4444]"}`}>{adv >= 0 ? "+" : ""}${adv.toLocaleString()}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
