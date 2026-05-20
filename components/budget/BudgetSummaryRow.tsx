"use client";

import { cn } from "@/lib/utils";

const stats = [
  { label: "Total Budgeted",   value: "$4,500.00" },
  { label: "Total Spent",      value: "$3,120.45", valueColor: "text-teal-600" },
  { label: "Total Remaining",  value: "$1,379.55" },
];

export function BudgetSummaryRow() {
  return (
    <div className="grid grid-cols-3 gap-4">
      {stats.map((s) => (
        <div key={s.label} className="rounded-2xl bg-slate-50 border border-slate-100 px-5 py-4">
          <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-1">{s.label}</p>
          <p className={cn("text-2xl font-extrabold tracking-tight", s.valueColor ?? "text-slate-900")}>{s.value}</p>
        </div>
      ))}
    </div>
  );
}