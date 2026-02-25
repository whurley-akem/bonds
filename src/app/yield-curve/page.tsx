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
      layout: { background: { color: "transparent" }, textColor: "#6b7280" },
      grid: { vertLines: { color: "rgba(255,255,255,0.03)" }, horzLines: { color: "rgba(255,255,255,0.03)" } },
      rightPriceScale: { borderColor: "rgba(255,255,255,0.05)" },
      timeScale: { borderColor: "rgba(255,255,255,0.05)" },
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
    <div>
      <div className="py-16">
        <h1 className="text-3xl md:text-5xl font-bold text-white">
          Treasury <span className="gradient-text">Yield Curve</span>
        </h1>
        <p className="text-lg text-[#6b7280] mt-3">Interactive yield curves with spread analysis.</p>
      </div>

      <div className="flex gap-3 flex-wrap mb-8">
        {yieldCurves.map((curve, i) => (
          <button
            key={i}
            onClick={() => toggleCurve(i)}
            className={`px-4 py-2 rounded-full text-sm border transition-colors ${
              activeCurves.has(i)
                ? "border-white/20 text-white"
                : "border-white/5 text-[#6b7280] hover:border-white/10"
            }`}
            style={activeCurves.has(i) ? { borderColor: `${curve.color}60`, background: `${curve.color}15` } : {}}
          >
            <span className="inline-block w-2.5 h-2.5 rounded-full mr-2" style={{ background: curve.color }} />
            {curve.label}
          </button>
        ))}
      </div>

      <div className="card mb-8">
        <div ref={chartRef} />
      </div>

      <div className="card mb-8">
        <h3 className="text-sm font-medium text-[#6b7280] mb-4 uppercase tracking-wide">Current Key Rates</h3>
        <div className="flex gap-6 flex-wrap">
          {currentCurve.data.map((d) => (
            <div key={d.tenor} className="text-center">
              <p className="text-xs text-[#6b7280] mb-1">{d.tenor}</p>
              <p className="font-mono font-medium text-white">{d.rate.toFixed(2)}%</p>
            </div>
          ))}
        </div>
      </div>

      <div className="card">
        <h3 className="text-sm font-medium text-[#6b7280] mb-4 uppercase tracking-wide">Spread Calculator</h3>
        <div className="flex items-center gap-4">
          <select value={spreadTo} onChange={(e) => setSpreadTo(e.target.value)} className="text-sm">
            {currentCurve.data.map((d) => <option key={d.tenor} value={d.tenor}>{d.tenor}</option>)}
          </select>
          <span className="text-[#6b7280]">minus</span>
          <select value={spreadFrom} onChange={(e) => setSpreadFrom(e.target.value)} className="text-sm">
            {currentCurve.data.map((d) => <option key={d.tenor} value={d.tenor}>{d.tenor}</option>)}
          </select>
          <span className="text-[#6b7280]">=</span>
          <span className={`text-xl font-bold font-mono ${Number(spread) >= 0 ? "text-[#22c55e]" : "text-[#ef4444]"}`}>
            {spread} bps
          </span>
        </div>
      </div>
    </div>
  );
}
