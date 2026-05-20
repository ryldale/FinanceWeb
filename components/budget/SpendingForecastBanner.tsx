"use client";

import { TrendingUp, Info } from "lucide-react";
import { BarChart, Bar, Cell, ResponsiveContainer, XAxis } from "recharts";

const forecastData = [
  { m: "J", v: 2800 }, { m: "F", v: 3100 }, { m: "M", v: 2600 },
  { m: "A", v: 4200 }, { m: "M", v: 4000 }, { m: "J", v: 3800 },
  { m: "J", v: 2900 }, { m: "A", v: 3300 },
];
const HIGHS = [3, 4];

export function SpendingForecastBanner() {
  return (
    <div className="rounded-3xl bg-slate-100 border border-slate-200 p-8 flex items-center gap-10">
      <div className="flex-1">
        <h2 className="text-2xl font-extrabold text-slate-900 leading-snug mb-3">
          You're on track for a 12% savings increase.
        </h2>
        <p className="text-sm text-slate-500 leading-relaxed mb-5 max-w-md">
          Based on your current spending velocity in{" "}
          <span className="font-bold text-slate-700">Transportation</span> and{" "}
          <span className="font-bold text-slate-700">Food</span>, you are projected to finish the month with an extra{" "}
          <span className="font-bold text-teal-600">$194.00</span> surplus.
        </p>
        <div className="flex items-center gap-4">
          <button className="flex items-center gap-1.5 text-sm font-semibold text-teal-700 hover:text-teal-600">
            <TrendingUp className="h-4 w-4" /> Optimal Velocity
          </button>
          <button className="flex items-center gap-1.5 text-sm font-medium text-slate-500 hover:text-slate-700">
            <Info className="h-4 w-4" /> Review Entertainment
          </button>
        </div>
      </div>

      <div className="w-72 shrink-0 rounded-2xl bg-white border border-slate-200 shadow-sm p-4">
        <div className="flex items-center justify-between mb-3">
          <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Spending Forecast</p>
          <span className="text-[10px] text-teal-600 font-semibold">Updated 2m ago</span>
        </div>
        <div className="h-28">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={forecastData} barCategoryGap="25%" barSize={20}>
              <XAxis dataKey="m" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: "#94a3b8" }} />
              <Bar dataKey="v" radius={[4, 4, 4, 4]}>
                {forecastData.map((_, i) => (
                  <Cell key={i} fill={HIGHS.includes(i) ? "#0d7a6b" : "#e2e8f0"} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}