"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

export function ExpensesHeader() {
  const [view, setView] = useState<"table" | "insights">("table");

  return (
    <div className="flex items-start justify-between">
      <div>
        <h1 className="text-4xl font-extrabold tracking-tight text-slate-900">All Expenses</h1>
        <p className="text-sm text-slate-400 mt-1">Detailed ledger of your institutional capital flow.</p>
      </div>
      <div className="flex items-center gap-1 rounded-full border border-slate-200 bg-white p-1 shadow-sm">
        {(["table", "insights"] as const).map((t) => (
          <button
            key={t}
            onClick={() => setView(t)}
            className={cn(
              "rounded-full px-5 py-2 text-sm font-medium capitalize transition-colors",
              view === t ? "bg-white shadow text-slate-900" : "text-slate-400 hover:text-slate-600"
            )}
          >
            {t.charAt(0).toUpperCase() + t.slice(1)}
          </button>
        ))}
      </div>
    </div>
  );
}