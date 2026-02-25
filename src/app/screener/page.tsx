"use client";
import { useState, useMemo } from "react";
import { mockBonds, Bond } from "@/data/mockBonds";

type SortKey = keyof Bond;
type SortDir = "asc" | "desc";

export default function Screener() {
  const [bondType, setBondType] = useState<string>("All");
  const [ratingFilter, setRatingFilter] = useState<string>("All");
  const [sectorFilter, setSectorFilter] = useState<string>("All");
  const [yieldMin, setYieldMin] = useState<string>("");
  const [yieldMax, setYieldMax] = useState<string>("");
  const [sortKey, setSortKey] = useState<SortKey>("ytm");
  const [sortDir, setSortDir] = useState<SortDir>("desc");

  const sectors = useMemo(() => ["All", ...Array.from(new Set(mockBonds.map((b) => b.sector)))], []);
  const ratings = useMemo(() => ["All", ...Array.from(new Set(mockBonds.map((b) => b.rating)))], []);

  const filtered = useMemo(() => {
    let bonds = [...mockBonds];
    if (bondType !== "All") bonds = bonds.filter((b) => b.type === bondType);
    if (ratingFilter !== "All") bonds = bonds.filter((b) => b.rating === ratingFilter);
    if (sectorFilter !== "All") bonds = bonds.filter((b) => b.sector === sectorFilter);
    if (yieldMin) bonds = bonds.filter((b) => b.ytm >= parseFloat(yieldMin));
    if (yieldMax) bonds = bonds.filter((b) => b.ytm <= parseFloat(yieldMax));
    bonds.sort((a, b) => {
      const av = a[sortKey], bv = b[sortKey];
      if (typeof av === "number" && typeof bv === "number") return sortDir === "asc" ? av - bv : bv - av;
      return sortDir === "asc" ? String(av).localeCompare(String(bv)) : String(bv).localeCompare(String(av));
    });
    return bonds;
  }, [bondType, ratingFilter, sectorFilter, yieldMin, yieldMax, sortKey, sortDir]);

  const toggleSort = (key: SortKey) => {
    if (sortKey === key) setSortDir(sortDir === "asc" ? "desc" : "asc");
    else { setSortKey(key); setSortDir("desc"); }
  };

  const SortIcon = ({ col }: { col: SortKey }) =>
    sortKey === col ? <span className="ml-1">{sortDir === "asc" ? "↑" : "↓"}</span> : null;

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold">Bond Screener</h2>

      <div className="flex gap-4 flex-wrap">
        <select value={bondType} onChange={(e) => setBondType(e.target.value)} className="text-sm">
          <option value="All">All Types</option>
          <option>Treasury</option>
          <option>Corporate</option>
          <option>Municipal</option>
        </select>
        <select value={ratingFilter} onChange={(e) => setRatingFilter(e.target.value)} className="text-sm">
          {ratings.map((r) => <option key={r}>{r}</option>)}
        </select>
        <select value={sectorFilter} onChange={(e) => setSectorFilter(e.target.value)} className="text-sm">
          {sectors.map((s) => <option key={s}>{s}</option>)}
        </select>
        <input type="number" placeholder="Min Yield %" value={yieldMin} onChange={(e) => setYieldMin(e.target.value)} className="w-28 text-sm" step="0.1" />
        <input type="number" placeholder="Max Yield %" value={yieldMax} onChange={(e) => setYieldMax(e.target.value)} className="w-28 text-sm" step="0.1" />
        <span className="text-sm text-[#94a3b8] self-center">{filtered.length} bonds</span>
      </div>

      <div className="bg-[#1a1f2e] border border-[#2a2f3e] rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table>
            <thead>
              <tr>
                {([
                  ["cusip", "CUSIP"], ["issuer", "Issuer"], ["type", "Type"], ["coupon", "Coupon"],
                  ["maturityDate", "Maturity"], ["ytm", "YTM"], ["price", "Price"], ["rating", "Rating"], ["sector", "Sector"],
                ] as [SortKey, string][]).map(([key, label]) => (
                  <th key={key} className="cursor-pointer hover:text-white" onClick={() => toggleSort(key)}>
                    {label}<SortIcon col={key} />
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((b) => (
                <tr key={b.cusip}>
                  <td className="font-mono text-xs">{b.cusip}</td>
                  <td>{b.issuer}</td>
                  <td><span className={`text-xs px-2 py-0.5 rounded-full ${b.type === "Treasury" ? "bg-[#3b82f6]/20 text-[#3b82f6]" : b.type === "Municipal" ? "bg-[#8b5cf6]/20 text-[#8b5cf6]" : "bg-[#f59e0b]/20 text-[#f59e0b]"}`}>{b.type}</span></td>
                  <td>{b.coupon.toFixed(3)}%</td>
                  <td>{b.maturityDate}</td>
                  <td className="font-mono">{b.ytm.toFixed(2)}%</td>
                  <td className="font-mono">${b.price.toFixed(2)}</td>
                  <td>{b.rating}</td>
                  <td className="text-[#94a3b8]">{b.sector}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
