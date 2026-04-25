"use client";

import { Shield, ShieldAlert, ShieldCheck } from "lucide-react";
import { TrustScore } from "@/lib/types";

interface TrustScoreBadgeProps {
  trust: TrustScore;
  size?: "sm" | "md" | "lg";
}

export default function TrustScoreBadge({
  trust,
  size = "md",
}: TrustScoreBadgeProps) {
  const config = {
    High: {
      icon: ShieldCheck,
      color: "text-emerald-400",
      bg: "bg-emerald-500/15",
      border: "border-emerald-500/30",
      ring: "bg-emerald-500",
    },
    Medium: {
      icon: Shield,
      color: "text-amber-400",
      bg: "bg-amber-500/15",
      border: "border-amber-500/30",
      ring: "bg-amber-500",
    },
    Low: {
      icon: ShieldAlert,
      color: "text-red-400",
      bg: "bg-red-500/15",
      border: "border-red-500/30",
      ring: "bg-red-500",
    },
  }[trust.level];

  const { icon: Icon } = config;

  const sizeClasses = {
    sm: { wrapper: "px-2 py-1 gap-1 text-xs", icon: "w-3 h-3", score: "text-sm font-bold" },
    md: { wrapper: "px-3 py-1.5 gap-1.5 text-sm", icon: "w-4 h-4", score: "text-base font-bold" },
    lg: { wrapper: "px-4 py-2 gap-2 text-base", icon: "w-5 h-5", score: "text-2xl font-bold" },
  }[size];

  return (
    <div
      className={`inline-flex items-center ${sizeClasses.wrapper} rounded-xl border ${config.bg} ${config.border}`}
    >
      <Icon className={`${sizeClasses.icon} ${config.color}`} />
      <span className={`${sizeClasses.score} ${config.color}`}>
        {trust.score}
      </span>
      <span className={`text-xs ${config.color} opacity-80`}>
        / 100 · {trust.level}
      </span>
    </div>
  );
}
