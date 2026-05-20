"use client";

import {
  BarChart, Bar, XAxis, Tooltip, ResponsiveContainer, Legend,
} from "recharts";

const data = [
  { month: "MAR", income: 5200, expenses: 3100 },
  { month: "APR", income: 6100, expenses: 4200 },
  { month: "MAY", income: 5800, expenses: 3700 },
  { month: "JUN", income: 7200, expenses: 4800 },
  { month: "JUL", income: 6400, expenses: 3900 },
  { month: "AUG", income: 6900, expenses: 4300 },
];

export function CashFlowDelta() {
  return (
    <div className="rounded-3xl bg-slate-50 border border-slate-100 shadow-sm p-6 flex flex-col gap-4">
      <div className="flex items-start justify-between">
        <div>
          <h2 className="text-xl font-bold text-slate-900">Cash Flow Delta</h2>
          <p className="text-sm text-slate-400 mt-0.5">Comparing monthly yield vs outbound obligations</p>
        </div>
        <div className="flex items-center gap-4 text-xs font-semibold uppercase tracking-widest">
          <span className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-sm inline-block bg-slate-800" />
            Income
          </span>
          <span className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-sm inline-block bg-teal-300" />
            Expenses
          </span>
        </div>
      </div>

      <div className="h-52">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} barCategoryGap="35%" barGap={4}>
            <XAxis
              dataKey="month"
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 11, fill: "#94a3b8", fontWeight: 500 }}
            />
            <Tooltip
              cursor={{ fill: "rgba(0,0,0,0.03)" }}
              content={({ active, payload, label }) =>
                active && payload?.length ? (
                  <div className="rounded-xl bg-white border border-slate-100 shadow px-3 py-2 text-xs space-y-1">
                    <p className="font-semibold text-slate-700">{label}</p>
                    {payload.map((p) => (
                      <p key={p.name} style={{ color: p.fill }}>
                        {p.name}: ${Number(p.value).toLocaleString()}
                      </p>
                    ))}
                  </div>
                ) : null
              }
            />
            <Bar dataKey="income"   fill="#1e293b" radius={[4, 4, 4, 4]} name="Income"   />
            <Bar dataKey="expenses" fill="#99f6e4" radius={[4, 4, 4, 4]} name="Expenses" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}