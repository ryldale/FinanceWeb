"use client";

import { SlidersHorizontal, Download } from "lucide-react";

export function ExpensesFilterBar() {
  return (
    <div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-sm">
      <div className="flex items-center gap-2 text-sm font-medium text-slate-500">
        <SlidersHorizontal className="h-4 w-4" /> Filters
      </div>
      <div className="h-4 w-px bg-slate-200 mx-1" />
      <div className="flex items-center gap-1 text-sm text-slate-600">
        <span className="text-slate-400">Category:</span>
        <span className="font-semibold">All Categories</span>
      </div>
      <div className="h-4 w-px bg-slate-200 mx-1" />
      <span className="text-sm font-semibold text-slate-600">📅 Last 30 Days</span>
      <div className="flex-1" />
      <button className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50 transition-colors">
        Export <Download className="h-4 w-4" />
      </button>
    </div>
  );
}