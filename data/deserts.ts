export interface DesertGapMetric {
  key: string;
  label: string;
  count: number;
  changePct: number;
  tone: "red" | "amber" | "violet" | "slate";
}

export const DESERT_GAP_METRICS: DesertGapMetric[] = [
  { key: "dialysis", label: "Dialysis Deserts", count: 16, changePct: 8, tone: "red" },
  { key: "trauma", label: "Trauma Care Gaps", count: 8, changePct: 5, tone: "amber" },
  { key: "neonatal", label: "Neonatal Emergency Gaps", count: 12, changePct: 6, tone: "violet" },
  { key: "oxygen", label: "Oxygen Supply Blackspots", count: 5, changePct: 3, tone: "slate" },
];

export const DESERT_TREND_SERIES = [
  { month: "Nov", dialysis: 19, trauma: 11, neonatal: 14, oxygen: 8 },
  { month: "Dec", dialysis: 18, trauma: 10, neonatal: 14, oxygen: 7 },
  { month: "Jan", dialysis: 18, trauma: 9, neonatal: 13, oxygen: 6 },
  { month: "Feb", dialysis: 17, trauma: 9, neonatal: 13, oxygen: 6 },
  { month: "Mar", dialysis: 17, trauma: 8, neonatal: 12, oxygen: 5 },
  { month: "Apr", dialysis: 16, trauma: 8, neonatal: 12, oxygen: 5 },
];
