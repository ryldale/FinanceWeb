"use client";

import { CalendarDays } from "lucide-react";

export function BudgetHeader() {
  return (
    <div className="flex items-start justify-between">
      <div>
        <p className="text-xs font-semibold uppercase tracking-widest text-slate-400 mb-1">Portfolio Overview</p>
        <h1 className="text-4xl font-extrabold tracking-tight text-slate-900">Monthly Budget Tracker</h1>
      </div>
      <div className="flex items-center gap-2">
        <button className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 shadow-sm hover:bg-slate-50 transition-colors">
          <CalendarDays className="h-4 w-4 text-slate-500" /> October 2023
        </button>
        <button className="rounded-xl bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-slate-700 transition-colors">
          Update Budget
        </button>
      </div>
    </div>
  );
}