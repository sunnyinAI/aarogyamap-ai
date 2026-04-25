import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function truncate(str: string, length: number): string {
  if (str.length <= length) return str;
  return str.slice(0, length) + "...";
}

export function capitalize(str: string): string {
  return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
}

export function slugify(str: string): string {
  return str
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export function formatScore(score: number): string {
  return Math.round(score).toString();
}

export function getTrustColor(level: "High" | "Medium" | "Low"): string {
  switch (level) {
    case "High":
      return "text-emerald-400";
    case "Medium":
      return "text-amber-400";
    case "Low":
      return "text-red-400";
  }
}

export function getTrustBgColor(level: "High" | "Medium" | "Low"): string {
  switch (level) {
    case "High":
      return "bg-emerald-500/20 border-emerald-500/30";
    case "Medium":
      return "bg-amber-500/20 border-amber-500/30";
    case "Low":
      return "bg-red-500/20 border-red-500/30";
  }
}

export function getRiskColor(risk: "high" | "medium" | "low"): string {
  switch (risk) {
    case "high":
      return "#ef4444";
    case "medium":
      return "#f59e0b";
    case "low":
      return "#10b981";
  }
}

export function debounce<T extends (...args: unknown[]) => unknown>(
  func: T,
  wait: number
): (...args: Parameters<T>) => void {
  let timeout: NodeJS.Timeout;
  return function (...args: Parameters<T>) {
    clearTimeout(timeout);
    timeout = setTimeout(() => func.apply(null, args), wait);
  };
}
