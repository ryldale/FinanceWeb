"use client";

import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts";

const segments = [
  { label: "Housing",     value: 40, color: "#1e293b" },
  { label: "Investments", value: 25, color: "#0d7a6b" },
  { label: "Lifestyle",   value: 15, color: "#cbd5e1" },
  { label: "Other",       value: 20, color: "#e2e8f0" },
];

export function Allocation() {
  return (
    <div className="rounded-3xl bg-white border border-slate-100 shadow-sm p-6 flex flex-col gap-4">
      <h2 className="text-xl font-bold text-slate-900">Allocation</h2>

      {/* Donut */}
      <div className="relative mx-auto h-44 w-44">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={segments}
              cx="50%"
              cy="50%"
              innerRadius={56}
              outerRadius={80}
              dataKey="value"
              strokeWidth={2}
              stroke="#fff"
            >
              {segments.map((s, i) => (
                <Cell key={i} fill={s.color} />
              ))}
            </Pie>
          </PieChart>
        </ResponsiveContainer>
        {/* Center label */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-[10px] font-semibold uppercase tracking-widest text-slate-400">Total</span>
          <span className="text-2xl font-bold text-slate-900">$12.4k</span>
        </div>
      </div>

      {/* Legend */}
      <div className="flex flex-col gap-3 mt-2">
        {segments.slice(0, 3).map((s) => (
          <div key={s.label} className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full inline-block" style={{ background: s.color }} />
              <span className="text-sm text-slate-600">{s.label}</span>
            </div>
            <span className="text-sm font-semibold text-slate-900">{s.value}%</span>
          </div>
        ))}
      </div>
    </div>
  );
}