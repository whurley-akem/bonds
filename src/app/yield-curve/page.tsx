"use client";
import { useState, useEffect, useRef } from "react";
import { yieldCurves } from "@/data/yieldCurveData";
import { createChart, LineSeries, type IChartApi } from "lightweight-charts";

export default function YieldCurvePage() {
  const chartRef = useRef<HTMLDivElement>(null);
  const chartApi = useRef<IChartApi | null>(null);
  const [activeCurves, setActiveCurves] = useState<Set<number>>(new Set([0]));
  const [spreadFrom, setSpreadFrom] = useState("2Y");
  const [spreadTo, setSpreadTo] = useState("10Y");

  const toggleCurve = (i: number) => {
    setActiveCurves((prev) => {
      const next = new Set(prev);
      if (next.has(i)) next.delete(i);
      else next.add(i);
      return next;
    });
  };

  useEffect(() => {
    if (!chartRef.current) return;
    chartRef.current.innerHTML = "";
    const chart = createChart(chartRef.current, {
      width: chartRef.current.clientWidth,
      height: 420,
      layout: { background: { color: "#1a1f2e" }, textColor: "#94a3b8" },
      grid: { vertLines: { color: "#2a2f3e" }, horzLines: { color: "#2a2f3e" } },
      rightPriceScale: { borderColor: "#2a2f3e" },
      timeScale: { borderColor: "#2a2f3e" },
    });
    chartApi.current = chart;

    yieldCurves.forEach((curve, i) => {
      if (!activeCurves.has(i)) return;
      const series = chart.addSeries(LineSeries, {
        color: curve.color,
        lineWidth: 2,
        title: curve.label,
      });
      series.setData(
        curve.data.map((d) => ({
          time: d.months as unknown as string,
          value: d.rate,
        }))
      );
    });

    chart.timeScale().fitContent();
    const handleResize = () => chart.applyOptions({ width: chartRef.current!.clientWidth });
    window.addEventListener("resize", handleResize);
    return () => { window.removeEventListener("resize", handleResize); chart.remove(); };
  }, [activeCurves]);

  const currentCurve = yieldCurves[0];
  const getRate = (tenor: string) => currentCurve.data.find((d) => d.tenor === tenor)?.rate ?? 0;
  const spread = ((getRate(spreadTo) - getRate(spreadFrom)) * 100).toFixed(0);

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold">Treasury Yield Curve</h2>

      <div className="flex gap-3 flex-wrap">
        {yieldCurves.map((curve, i) => (
          <button
            key={i}
            onClick={() => toggleCurve(i)}
            className={`px-4 py-2 rounded-lg text-sm border transition-colors ${
              activeCurves.has(i)
                ? "border-[var(--blue)] bg-[var(--blue)]/15 text-white"
                : "border-[#2a2f3e] text-[#94a3b8] hover:border-[#94a3b8]"
            }`}
            style={activeCurves.has(i) ? { borderColor: curve.color, background: `${curve.color}20` } : {}}
          >
            <span className="inline-block w-3 h-3 rounded-full mr-2" style={{ background: curve.color }} />
            {curve.label}
          </button>
        ))}
      </div>

      <div className="bg-[#1a1f2e] border border-[#2a2f3e] rounded-xl p-5">
        <div ref={chartRef} />
      </div>

      {/* Key Rates Table */}
      <div className="bg-[#1a1f2e] border border-[#2a2f3e] rounded-xl p-5">
        <h3 className="text-sm font-medium text-[#94a3b8] mb-3 uppercase tracking-wide">Current Key Rates</h3>
        <div className="flex gap-4 flex-wrap">
          {currentCurve.data.map((d) => (
            <div key={d.tenor} className="text-center">
              <p className="text-xs text-[#94a3b8]">{d.tenor}</p>
              <p className="font-mono font-medium">{d.rate.toFixed(2)}%</p>
            </div>
          ))}
        </div>
      </div>

      {/* Spread Calculator */}
      <div className="bg-[#1a1f2e] border border-[#2a2f3e] rounded-xl p-5">
        <h3 className="text-sm font-medium text-[#94a3b8] mb-3 uppercase tracking-wide">Spread Calculator</h3>
        <div className="flex items-center gap-4">
          <select value={spreadTo} onChange={(e) => setSpreadTo(e.target.value)} className="text-sm">
            {currentCurve.data.map((d) => <option key={d.tenor} value={d.tenor}>{d.tenor}</option>)}
          </select>
          <span className="text-[#94a3b8]">minus</span>
          <select value={spreadFrom} onChange={(e) => setSpreadFrom(e.target.value)} className="text-sm">
            {currentCurve.data.map((d) => <option key={d.tenor} value={d.tenor}>{d.tenor}</option>)}
          </select>
          <span className="text-[#94a3b8]">=</span>
          <span className={`text-xl font-bold font-mono ${Number(spread) >= 0 ? "text-[#22c55e]" : "text-[#ef4444]"}`}>
            {spread} bps
          </span>
        </div>
      </div>
    </div>
  );
}
