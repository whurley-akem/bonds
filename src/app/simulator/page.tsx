"use client";
import { useState, useMemo } from "react";

interface SimPoint { year: number; etfValue: number; ladderValue: number; etfReturn: number; ladderReturn: number; }

function simulate(initialInvestment: number, rateShockBps: number, years: number): SimPoint[] {
  const points: SimPoint[] = [];
  const etfDuration = 6.5; // BND average duration
  const etfYield = 4.3;
  const ladderYield = 4.45;
  const ladderDuration = 5;

  let etfValue = initialInvestment;
  let ladderValue = initialInvestment;

  for (let y = 0; y <= years; y++) {
    points.push({
      year: y,
      etfValue: Math.round(etfValue),
      ladderValue: Math.round(ladderValue),
      etfReturn: ((etfValue - initialInvestment) / initialInvestment) * 100,
      ladderReturn: ((ladderValue - initialInvestment) / initialInvestment) * 100,
    });

    if (y === 0) {
      // Apply rate shock in year 0
      const etfPriceImpact = -etfDuration * (rateShockBps / 100);
      const ladderPriceImpact = -ladderDuration * (rateShockBps / 100);
      etfValue *= (1 + etfPriceImpact / 100);
      ladderValue *= (1 + ladderPriceImpact / 100);
    }

    // Income + gradual recovery
    const etfIncomeRate = etfYield + (rateShockBps / 100) * Math.min(1, y / 5);
    etfValue *= (1 + etfIncomeRate / 100);

    // Ladder bonds mature at par - gradual return to par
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
    <div className="space-y-6">
      <h2 className="text-2xl font-bold">ETF vs Individual Bonds Simulator</h2>
      <p className="text-[#94a3b8]">Compare BND/AGG-style ETF performance versus a Treasury ladder under different rate scenarios</p>

      <div className="flex gap-3">
        {scenarios.map((s) => (
          <button key={s.value} onClick={() => setRateShock(s.value)}
            className={`px-4 py-2 rounded-lg text-sm border transition-colors ${rateShock === s.value ? "border-[#3b82f6] bg-[#3b82f6]/15 text-white" : "border-[#2a2f3e] text-[#94a3b8]"}`}>
            {s.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-3 gap-4">
        <div className="bg-[#1a1f2e] border border-[#2a2f3e] rounded-xl p-5">
          <p className="text-sm text-[#94a3b8]">Rate Shock</p>
          <p className="text-2xl font-bold">{rateShock > 0 ? "+" : ""}{rateShock} bps</p>
        </div>
        <div className="bg-[#1a1f2e] border border-[#2a2f3e] rounded-xl p-5">
          <p className="text-sm text-[#94a3b8]">ETF Final Value</p>
          <p className="text-2xl font-bold text-[#f59e0b]">${data[data.length - 1]?.etfValue.toLocaleString()}</p>
        </div>
        <div className="bg-[#1a1f2e] border border-[#2a2f3e] rounded-xl p-5">
          <p className="text-sm text-[#94a3b8]">Ladder Final Value</p>
          <p className="text-2xl font-bold text-[#3b82f6]">${data[data.length - 1]?.ladderValue.toLocaleString()}</p>
        </div>
      </div>

      {/* Visual chart using bars */}
      <div className="bg-[#1a1f2e] border border-[#2a2f3e] rounded-xl p-5">
        <h3 className="text-sm font-medium text-[#94a3b8] uppercase tracking-wide mb-4">Portfolio Value Over Time</h3>
        <div className="flex items-end gap-2 h-64">
          {data.map((d) => (
            <div key={d.year} className="flex-1 flex flex-col items-center gap-1">
              <div className="w-full flex gap-0.5 items-end" style={{ height: "220px" }}>
                <div className="flex-1 rounded-t transition-all" style={{ height: `${((d.etfValue - minVal) / range) * 100}%`, background: "#f59e0b" }} />
                <div className="flex-1 rounded-t transition-all" style={{ height: `${((d.ladderValue - minVal) / range) * 100}%`, background: "#3b82f6" }} />
              </div>
              <span className="text-xs text-[#94a3b8]">Y{d.year}</span>
            </div>
          ))}
        </div>
        <div className="flex gap-6 mt-4 justify-center">
          <div className="flex items-center gap-2"><div className="w-3 h-3 rounded bg-[#f59e0b]" /><span className="text-sm text-[#94a3b8]">Bond ETF (BND)</span></div>
          <div className="flex items-center gap-2"><div className="w-3 h-3 rounded bg-[#3b82f6]" /><span className="text-sm text-[#94a3b8]">Treasury Ladder</span></div>
        </div>
      </div>

      {/* Key Insight */}
      <div className="bg-[#1a1f2e] border border-[#3b82f6]/30 rounded-xl p-5">
        <h3 className="text-[#3b82f6] font-medium mb-2">💡 The Certainty Advantage</h3>
        <p className="text-[#94a3b8] text-sm">
          Individual bonds return to par at maturity regardless of rate changes. When rates rise {rateShock > 0 ? `by ${rateShock}bps` : ""}, 
          ETFs suffer permanent NAV loss that takes years to recover through higher reinvestment yields. 
          A bond ladder provides predictable income and guaranteed return of principal — your money comes back on schedule.
        </p>
      </div>

      {/* Data Table */}
      <div className="bg-[#1a1f2e] border border-[#2a2f3e] rounded-xl overflow-hidden">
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
