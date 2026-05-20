"use client";

import { useState } from "react";
import { BarChart, Bar, Cell, Tooltip, ResponsiveContainer } from "recharts";

const data = [
  { month: "JAN", income: 3200, expenses: 2100 },
  { month: "FEB", income: 4100, expenses: 2800 },
  { month: "MAR", income: 3500, expenses: 2200 },
  { month: "APR", income: 4800, expenses: 3100 },
  { month: "MAY", income: 5450, expenses: 3400 },
  { month: "JUN", income: 4200, expenses: 2700 },
  { month: "JUL", income: 3800, expenses: 2500 },
  { month: "AUG", income: 3100, expenses: 2000 },
  { month: "SEP", income: 4500, expenses: 2900 },
  { month: "OCT", income: 2900, expenses: 1800 },
  { month: "NOV", income: 3700, expenses: 2400 },
  { month: "DEC", income: 4300, expenses: 2600 },
];

const ACTIVE_MONTH = "MAY";

export function MonthlySummary() {
  const [tab, setTab] = useState<"income" | "expenses">("income");

  return (
    <div className="rounded-3xl bg-white border border-slate-100 shadow-sm p-6 flex flex-col gap-4">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <h2 className="text-xl font-bold text-slate-900">Monthly Summary</h2>
          <p className="text-sm text-slate-400 mt-0.5">Jan 1 – May 31, 2024</p>
        </div>
        {/* Toggle */}
        <div className="flex items-center gap-1 rounded-full bg-slate-100 p-1 text-sm font-medium">
          <button
            onClick={() => setTab("income")}
            className={`rounded-full px-4 py-1.5 transition-colors ${
              tab === "income" ? "bg-white text-slate-900 shadow-sm" : "text-slate-400 hover:text-slate-600"
            }`}
          >
            Income
          </button>
          <button
            onClick={() => setTab("expenses")}
            className={`rounded-full px-4 py-1.5 transition-colors ${
              tab === "expenses" ? "bg-white text-slate-900 shadow-sm" : "text-slate-400 hover:text-slate-600"
            }`}
          >
            Expenses
          </button>
        </div>
      </div>

      {/* Chart */}
      <div className="h-52">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} barCategoryGap="30%" barSize={28}>
            <Tooltip
              cursor={false}
              content={({ active, payload }) => {
                if (active && payload?.length) {
                  return (
                    <div className="rounded-xl bg-slate-900 px-3 py-1.5 text-sm font-semibold text-white shadow">
                      ${payload[0].value?.toLocaleString()}
                    </div>
                  );
                }
                return null;
              }}
            />
            <Bar dataKey={tab} radius={[6, 6, 6, 6]}>
              {data.map((entry) => (
                <Cell
                  key={entry.month}
                  fill={entry.month === ACTIVE_MONTH ? "#0d7a6b" : "#e8eaed"}
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Month labels */}
      <div className="flex justify-between px-1 text-[11px] font-medium text-slate-400 uppercase tracking-wide">
        {data.map((d) => (
          <span
            key={d.month}
            className={d.month === ACTIVE_MONTH ? "text-slate-700 font-semibold" : ""}
          >
            {d.month}
          </span>
        ))}
      </div>
    </div>
  );
}