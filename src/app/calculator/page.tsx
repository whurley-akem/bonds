"use client";
import { useState, useMemo } from "react";

function calcYTM(faceValue: number, coupon: number, price: number, years: number, freq: number): number {
  if (years <= 0 || price <= 0) return 0;
  const c = (faceValue * coupon / 100) / freq;
  const n = Math.round(years * freq);
  let lo = 0, hi = 1;
  for (let i = 0; i < 100; i++) {
    const mid = (lo + hi) / 2;
    let pv = 0;
    for (let j = 1; j <= n; j++) pv += c / Math.pow(1 + mid / freq, j);
    pv += faceValue / Math.pow(1 + mid / freq, n);
    if (pv > price) lo = mid; else hi = mid;
  }
  return ((lo + hi) / 2) * 100;
}

function calcDuration(faceValue: number, coupon: number, ytm: number, years: number, freq: number) {
  const c = (faceValue * coupon / 100) / freq;
  const n = Math.round(years * freq);
  const y = ytm / 100 / freq;
  let macNum = 0, macDen = 0;
  for (let j = 1; j <= n; j++) {
    const t = j / freq;
    const pv = c / Math.pow(1 + y, j);
    macNum += t * pv;
    macDen += pv;
  }
  const pvFace = faceValue / Math.pow(1 + y, n);
  macNum += (n / freq) * pvFace;
  macDen += pvFace;
  const macaulay = macDen > 0 ? macNum / macDen : 0;
  const modified = macaulay / (1 + y);
  return { macaulay, modified };
}

function calcConvexity(faceValue: number, coupon: number, ytm: number, years: number, freq: number) {
  const c = (faceValue * coupon / 100) / freq;
  const n = Math.round(years * freq);
  const y = ytm / 100 / freq;
  let num = 0, den = 0;
  for (let j = 1; j <= n; j++) {
    const pv = c / Math.pow(1 + y, j);
    num += (j * (j + 1)) * pv;
    den += pv;
  }
  const pvFace = faceValue / Math.pow(1 + y, n);
  num += (n * (n + 1)) * pvFace;
  den += pvFace;
  return den > 0 ? num / (den * Math.pow(1 + y, 2) * freq * freq) : 0;
}

export default function Calculator() {
  const [faceValue, setFaceValue] = useState(1000);
  const [couponRate, setCouponRate] = useState(4.5);
  const [maturityDate, setMaturityDate] = useState("2030-06-15");
  const [marketPrice, setMarketPrice] = useState(985);
  const [settlementDate] = useState("2026-02-24");

  const results = useMemo(() => {
    const settlement = new Date(settlementDate);
    const maturity = new Date(maturityDate);
    const years = (maturity.getTime() - settlement.getTime()) / (365.25 * 24 * 60 * 60 * 1000);
    if (years <= 0) return null;
    const freq = 2;
    const ytm = calcYTM(faceValue, couponRate, marketPrice / 100 * faceValue, years, freq);
    const currentYield = faceValue * couponRate / 100 / (marketPrice / 100 * faceValue) * 100;
    const { macaulay, modified } = calcDuration(faceValue, couponRate, ytm, years, freq);
    const convexity = calcConvexity(faceValue, couponRate, ytm, years, freq);

    // Accrued interest (simplified 30/360)
    const lastCouponMonth = settlement.getMonth() < 6 ? 0 : 6;
    const lastCoupon = new Date(settlement.getFullYear(), lastCouponMonth, 15);
    const daysSince = Math.max(0, (settlement.getTime() - lastCoupon.getTime()) / (24 * 60 * 60 * 1000));
    const accruedInterest = (faceValue * couponRate / 100 / 2) * (daysSince / 180);
    const cleanPrice = marketPrice / 100 * faceValue;
    const dirtyPrice = cleanPrice + accruedInterest;

    return { ytm, currentYield, macaulay, modified, convexity, accruedInterest, cleanPrice, dirtyPrice };
  }, [faceValue, couponRate, maturityDate, marketPrice, settlementDate]);

  const ResultRow = ({ label, value, unit = "" }: { label: string; value: number | null | undefined; unit?: string }) => (
    <div className="flex justify-between py-2 border-b border-[#2a2f3e]">
      <span className="text-[#94a3b8]">{label}</span>
      <span className="font-mono">{value != null ? value.toFixed(4) : "—"}{unit}</span>
    </div>
  );

  return (
    <div className="space-y-6 max-w-4xl">
      <h2 className="text-2xl font-bold">Bond Calculator</h2>

      <div className="grid grid-cols-2 gap-6">
        <div className="bg-[#1a1f2e] border border-[#2a2f3e] rounded-xl p-5 space-y-4">
          <h3 className="text-sm font-medium text-[#94a3b8] uppercase tracking-wide">Inputs</h3>
          <div>
            <label className="text-sm text-[#94a3b8] block mb-1">Face Value ($)</label>
            <input type="number" value={faceValue} onChange={(e) => setFaceValue(Number(e.target.value))} className="w-full" />
          </div>
          <div>
            <label className="text-sm text-[#94a3b8] block mb-1">Coupon Rate (%)</label>
            <input type="number" value={couponRate} onChange={(e) => setCouponRate(Number(e.target.value))} className="w-full" step="0.125" />
          </div>
          <div>
            <label className="text-sm text-[#94a3b8] block mb-1">Maturity Date</label>
            <input type="date" value={maturityDate} onChange={(e) => setMaturityDate(e.target.value)} className="w-full" />
          </div>
          <div>
            <label className="text-sm text-[#94a3b8] block mb-1">Market Price (% of par)</label>
            <input type="number" value={marketPrice} onChange={(e) => setMarketPrice(Number(e.target.value))} className="w-full" step="0.01" />
          </div>
        </div>

        <div className="bg-[#1a1f2e] border border-[#2a2f3e] rounded-xl p-5">
          <h3 className="text-sm font-medium text-[#94a3b8] uppercase tracking-wide mb-2">Results</h3>
          {results ? (
            <div>
              <ResultRow label="Yield to Maturity" value={results.ytm} unit="%" />
              <ResultRow label="Current Yield" value={results.currentYield} unit="%" />
              <ResultRow label="Macaulay Duration" value={results.macaulay} unit=" yrs" />
              <ResultRow label="Modified Duration" value={results.modified} unit=" yrs" />
              <ResultRow label="Convexity" value={results.convexity} />
              <ResultRow label="Accrued Interest" value={results.accruedInterest} unit="" />
              <ResultRow label="Clean Price" value={results.cleanPrice} unit="" />
              <ResultRow label="Dirty Price" value={results.dirtyPrice} unit="" />
            </div>
          ) : (
            <p className="text-[#94a3b8]">Enter valid inputs to see results</p>
          )}
        </div>
      </div>
    </div>
  );
}
