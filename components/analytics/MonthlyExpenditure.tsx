"use client";

import {
  AreaChart, Area, XAxis, Tooltip, ResponsiveContainer,
} from "recharts";

const data = [
  { month: "JAN", value: 2100 },
  { month: "FEB", value: 3400 },
  { month: "MAR", value: 2900 },
  { month: "APR", value: 4200 },
  { month: "MAY", value: 3800 },
  { month: "JUN", value: 5100 },
  { month: "JUL", value: 4700 },
  { month: "AUG", value: 6200 },
  { month: "SEP", value: 5800 },
];

export function MonthlyExpenditure() {
  return (
    <div className="rounded-3xl bg-white border border-slate-100 shadow-sm p-6 flex flex-col gap-4">
      <div className="flex items-start justify-between">
        <div>
          <h2 className="text-xl font-bold text-slate-900">Monthly Expenditure</h2>
          <p className="text-sm text-slate-400 mt-0.5">Total spend across all connected institutions</p>
        </div>
        <span className="flex items-center gap-1.5 rounded-full bg-teal-50 px-3 py-1 text-xs font-semibold text-teal-700">
          <span className="h-1.5 w-1.5 rounded-full bg-teal-500 inline-block" />
          UP 4.2%
        </span>
      </div>

      <div className="h-52">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 8, right: 4, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id="expendGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#0d7a6b" stopOpacity={0.15} />
                <stop offset="100%" stopColor="#0d7a6b" stopOpacity={0} />
              </linearGradient>
            </defs>
            <XAxis
              dataKey="month"
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 11, fill: "#94a3b8", fontWeight: 500 }}
            />
            <Tooltip
              cursor={{ stroke: "#0d7a6b", strokeWidth: 1, strokeDasharray: "4 4" }}
              content={({ active, payload }) =>
                active && payload?.length ? (
                  <div className="rounded-xl bg-slate-900 px-3 py-1.5 text-sm font-semibold text-white shadow">
                    ${payload[0].value?.toLocaleString()}
                  </div>
                ) : null
              }
            />
            <Area
              type="monotone"
              dataKey="value"
              stroke="#0d7a6b"
              strokeWidth={2}
              fill="url(#expendGrad)"
              dot={{ r: 3, fill: "#0d7a6b", strokeWidth: 0 }}
              activeDot={{ r: 5, fill: "#0d7a6b" }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}