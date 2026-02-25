export interface YieldPoint {
  tenor: string;
  months: number;
  rate: number;
}

export interface YieldCurve {
  label: string;
  date: string;
  color: string;
  data: YieldPoint[];
}

const tenors = [
  { tenor: '1M', months: 1 },
  { tenor: '3M', months: 3 },
  { tenor: '6M', months: 6 },
  { tenor: '1Y', months: 12 },
  { tenor: '2Y', months: 24 },
  { tenor: '3Y', months: 36 },
  { tenor: '5Y', months: 60 },
  { tenor: '7Y', months: 84 },
  { tenor: '10Y', months: 120 },
  { tenor: '20Y', months: 240 },
  { tenor: '30Y', months: 360 },
];

export const yieldCurves: YieldCurve[] = [
  {
    label: 'Current',
    date: '2026-02-24',
    color: '#3b82f6',
    data: tenors.map((t) => ({
      ...t,
      rate: [4.85, 4.78, 4.72, 4.55, 4.35, 4.28, 4.22, 4.30, 4.45, 4.68, 4.72][tenors.indexOf(t)],
    })),
  },
  {
    label: '1 Month Ago',
    date: '2026-01-24',
    color: '#8b5cf6',
    data: tenors.map((t) => ({
      ...t,
      rate: [4.90, 4.82, 4.75, 4.60, 4.40, 4.32, 4.25, 4.33, 4.48, 4.70, 4.75][tenors.indexOf(t)],
    })),
  },
  {
    label: '6 Months Ago',
    date: '2025-08-24',
    color: '#f59e0b',
    data: tenors.map((t) => ({
      ...t,
      rate: [5.25, 5.18, 5.05, 4.85, 4.55, 4.42, 4.30, 4.35, 4.42, 4.58, 4.65][tenors.indexOf(t)],
    })),
  },
  {
    label: '1 Year Ago',
    date: '2025-02-24',
    color: '#ef4444',
    data: tenors.map((t) => ({
      ...t,
      rate: [5.40, 5.35, 5.20, 4.95, 4.62, 4.48, 4.35, 4.38, 4.45, 4.60, 4.68][tenors.indexOf(t)],
    })),
  },
];
