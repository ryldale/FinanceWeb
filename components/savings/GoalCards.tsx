"use client";

import { ShieldCheck, Car, Plane } from "lucide-react";
import type { LucideIcon } from "lucide-react";

type Goal = {
  icon: LucideIcon;
  label: string;
  sub: string;
  saved: number;
  target: number;
  pct: number;
  active: boolean;
};

const goals: Goal[] = [
  { icon: ShieldCheck, label: "Emergency Fund", sub: "Financial security buffer", saved: 35000, target: 50000, pct: 70, active: true },
  { icon: Car,         label: "New Car",         sub: "2024 Sedan Upgrade",        saved: 12400, target: 45000, pct: 27, active: false },
  { icon: Plane,       label: "Summer Travel",   sub: "European Expedition",       saved: 8500,  target: 10000, pct: 85, active: false },
];

export function GoalCards() {
  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
      {goals.map((g) => {
        const Icon = g.icon;
        return (
          <div key={g.label} className="relative rounded-3xl bg-white border border-slate-100 shadow-sm p-6 flex flex-col gap-4">
            {g.active && (
              <span className="absolute top-4 right-4 rounded-full bg-teal-50 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-teal-700">
                Active
              </span>
            )}
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-slate-100">
              <Icon className="h-5 w-5 text-teal-700" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-slate-900">{g.label}</h3>
              <p className="text-sm text-slate-400">{g.sub}</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-slate-900">${g.saved.toLocaleString()}</p>
              <div className="flex items-center justify-between mt-1">
                <p className="text-sm text-slate-400">Saved of ${g.target.toLocaleString()}</p>
                <span className="text-sm font-bold text-teal-700">{g.pct}%</span>
              </div>
              <div className="mt-2 h-1.5 w-full rounded-full bg-slate-100">
                <div className="h-1.5 rounded-full bg-teal-600 transition-all" style={{ width: `${g.pct}%` }} />
              </div>
            </div>
            <div className="flex gap-2 mt-1">
              <button className="flex-1 rounded-full bg-slate-100 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-200 transition-colors">
                Details
              </button>
              <button className="flex-1 rounded-full bg-slate-900 py-2.5 text-sm font-semibold text-white hover:bg-slate-700 transition-colors">
                Add to Goal
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
}