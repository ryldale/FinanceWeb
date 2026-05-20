"use client";

import { Target, BarChart2 } from "lucide-react";
import { cn } from "@/lib/utils";

const cards = [
  { label: "Monthly Burn",    badge: "↘ 4.2%", badgeColor: "text-teal-600", value: "$82,450.00", progress: 68, dark: false },
  { label: "Opex Efficiency", badge: "Target Met", badgeColor: "text-teal-600", value: "94.2%", sub: "Top 5th percentile in Sector", showTargetIcon: true, dark: false },
  { label: "Projected EOY",   value: "$1.2M", sub: "Audited by Atelier Intelligence", dark: true },
];

export function ExpensesSummaryCards() {
  return (
    <div className="grid grid-cols-3 gap-4">
      {cards.map((c, i) => (
        <div key={i} className={cn("rounded-3xl p-6 border", c.dark ? "bg-slate-900 text-white border-slate-800" : "bg-white border-slate-100 shadow-sm")}>
          <div className="flex items-center justify-between mb-3">
            <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400">{c.label}</p>
            {"badge" in c && (
              <span className={cn("text-xs font-semibold flex items-center gap-1", c.badgeColor)}>
                {"showTargetIcon" in c && <Target className="h-3 w-3" />}
                {c.badge}
              </span>
            )}
          </div>
          <p className={cn("text-3xl font-extrabold tracking-tight", c.dark ? "text-white" : "text-slate-900")}>{c.value}</p>
          {"progress" in c && (
            <div className="mt-3 h-1 w-full rounded-full bg-slate-100">
              <div className="h-1 rounded-full bg-teal-600" style={{ width: `${c.progress}%` }} />
            </div>
          )}
          {c.sub && (
            <p className={cn("mt-2 text-xs", c.dark ? "text-slate-400" : "text-slate-500")}>
              {c.dark && <BarChart2 className="h-3 w-3 inline mr-1 text-teal-500" />}
              {c.sub}
            </p>
          )}
        </div>
      ))}
    </div>
  );
}