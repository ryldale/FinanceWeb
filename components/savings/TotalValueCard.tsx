"use client";

import { TrendingUp } from "lucide-react";

export function TotalValueCard() {
  return (
    <div className="rounded-3xl bg-slate-900 text-white p-6 flex flex-col justify-between">
      <div>
        <p className="text-[10px] font-semibold uppercase tracking-widest text-slate-400 mb-2">Total Value</p>
        <p className="text-5xl font-extrabold tracking-tight leading-none">$55,900</p>
      </div>
      <div>
        <p className="text-sm text-slate-400 leading-relaxed mb-4">
          Your aggregate savings have grown by 12.5% this month.
        </p>
        <button className="flex items-center gap-1 text-sm font-semibold text-white underline underline-offset-4 hover:text-teal-400 transition-colors">
          View Report <TrendingUp className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}