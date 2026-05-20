"use client";

import { Plus } from "lucide-react";

export function SavingsHero() {
  return (
    <div className="rounded-3xl bg-slate-900 text-white px-8 py-8 flex items-start justify-between">
      <div>
        <p className="text-xs font-semibold uppercase tracking-widest text-slate-400 mb-1">Overview</p>
        <h1 className="text-4xl font-extrabold tracking-tight mb-3">Precision Saving</h1>
        <p className="text-slate-400 text-sm max-w-md leading-relaxed">
          You've reached 70% of your quarterly goal. Strategic allocation is recommended for the Emergency Fund.
        </p>
      </div>
      <button className="flex items-center gap-2 rounded-full border border-slate-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-slate-800 transition-colors shrink-0 mt-1">
        <Plus className="h-4 w-4" /> Add Transaction
      </button>
    </div>
  );
}