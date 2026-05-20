"use client";

import { useState } from "react";
import { Search, ChevronLeft, ChevronRight, Cloud, Building2, Utensils, Plane } from "lucide-react";
import { cn } from "@/lib/utils";

const allRecords = [
  { id: "#AT-9420", vendor: "Amazon Web Services", category: "SaaS",        date: "Oct 12, 2024", amount: -1240.00, status: "Settled",  icon: Cloud     },
  { id: "#AT-9418", vendor: "Vanguard Real Estate",  category: "Investments", date: "Oct 11, 2024", amount: 4850.00,  status: "Settled",  icon: Building2 },
  { id: "#AT-9399", vendor: "The Gilded Fork",        category: "Dining",      date: "Oct 09, 2024", amount: -342.15,  status: "Pending",  icon: Utensils  },
  { id: "#AT-9382", vendor: "Lufthansa Airways",      category: "Travel",      date: "Oct 05, 2024", amount: -2100.00, status: "Settled",  icon: Plane     },
];

const statusStyle: Record<string, string> = {
  Settled: "bg-slate-100 text-slate-600",
  Pending: "bg-amber-50 text-amber-600",
};

export function AuditTrail() {
  const [query, setQuery] = useState("");

  const filtered = allRecords.filter(
    (r) =>
      r.vendor.toLowerCase().includes(query.toLowerCase()) ||
      r.category.toLowerCase().includes(query.toLowerCase()) ||
      r.id.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="rounded-3xl bg-white border border-slate-100 shadow-sm p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-slate-900">Audit Trail</h2>
        <div className="flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-4 py-2 w-56">
          <Search className="h-4 w-4 shrink-0 text-slate-400" />
          <input
            placeholder="Filter records..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="bg-transparent text-sm text-slate-700 placeholder:text-slate-400 outline-none w-full"
          />
        </div>
      </div>

      {/* Column headers */}
      <div className="grid grid-cols-[0.8fr_1.8fr_1fr_1fr_1fr_0.7fr] text-[11px] font-semibold uppercase tracking-widest text-slate-400 pb-3 border-b border-slate-100 px-2">
        <span>Transaction ID</span>
        <span>Entity / Vendor</span>
        <span>Category</span>
        <span>Date</span>
        <span className="text-right">Amount</span>
        <span className="text-right">Status</span>
      </div>

      {/* Rows */}
      <div className="divide-y divide-slate-50">
        {filtered.map((row, i) => (
          <div
            key={i}
            className="grid grid-cols-[0.8fr_1.8fr_1fr_1fr_1fr_0.7fr] items-center py-4 hover:bg-slate-50/60 rounded-xl transition-colors px-2"
          >
            <span className="text-xs font-mono text-slate-400">{row.id}</span>

            <div className="flex items-center gap-3">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-slate-100">
                <row.icon className="h-4 w-4 text-slate-500" />
              </div>
              <span className="text-sm font-semibold text-slate-900 leading-tight">{row.vendor}</span>
            </div>

            <span className="inline-block rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600 w-fit">
              {row.category}
            </span>

            <span className="text-sm text-slate-500">{row.date}</span>

            <span className={cn("text-right text-sm font-semibold", row.amount > 0 ? "text-teal-600" : "text-slate-800")}>
              {row.amount > 0 ? "+" : ""}-${Math.abs(row.amount).toFixed(2).replace("-", "")}
            </span>

            <div className="flex justify-end">
              <span className={cn("rounded-full px-3 py-1 text-xs font-semibold", statusStyle[row.status])}>
                {row.status}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Footer */}
      <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-4">
        <span className="text-xs text-slate-400">Showing {filtered.length} of 248 records</span>
        <div className="flex items-center gap-1">
          <button className="flex h-7 w-7 items-center justify-center rounded-lg border border-slate-200 text-slate-400 hover:bg-slate-100 transition-colors">
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button className="flex h-7 w-7 items-center justify-center rounded-lg border border-slate-200 text-slate-400 hover:bg-slate-100 transition-colors">
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}