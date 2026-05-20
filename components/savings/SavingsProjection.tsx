"use client";

import { useState } from "react";
import { BarChart, Bar, Cell, ResponsiveContainer, XAxis, Tooltip } from "recharts";
import { cn } from "@/lib/utils";

const projectionData = [
  { month: "JAN", value: 3200 }, { month: "FEB", value: 4100 },
  { month: "MAR", value: 3700 }, { month: "APR", value: 5200 },
  { month: "MAY", value: 5100 }, { month: "JUN", value: 5600 },
  { month: "JUL", value: 7200 },
];

export function SavingsProjection() {
  const [tab, setTab] = useState<"weekly" | "monthly">("monthly");

  return (
    <div className="rounded-3xl bg-slate-50 border border-slate-100 p-6 flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold text-slate-900">Savings Projection</h2>
        <div className="flex items-center gap-1 rounded-full bg-white border border-slate-200 p-1 text-sm font-medium shadow-sm">
          {(["weekly", "monthly"] as const).map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={cn(
                "rounded-full px-4 py-1.5 capitalize transition-colors",
                tab === t ? "bg-slate-900 text-white" : "text-slate-400 hover:text-slate-700"
              )}
            >
              {t.charAt(0).toUpperCase() + t.slice(1)}
            </button>
          ))}
        </div>
      </div>
      <div className="h-52">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={projectionData} barCategoryGap="30%" barSize={36}>
            <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: "#94a3b8", fontWeight: 500 }} />
            <Tooltip cursor={false} content={({ active, payload }) =>
              active && payload?.length ? (
                <div className="rounded-xl bg-slate-900 px-3 py-1.5 text-sm font-semibold text-white shadow">
                  ${payload[0].value?.toLocaleString()}
                </div>
              ) : null
            } />
            <Bar dataKey="value" radius={[8, 8, 8, 8]}>
              {projectionData.map((d) => (
                <Cell key={d.month} fill={d.month === "JUL" ? "#0d7a6b" : "#cce8e4"} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}