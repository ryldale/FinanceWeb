"use client";

import { Utensils, Home, Tv, Car, PiggyBank, Plus } from "lucide-react";
import { cn } from "@/lib/utils";

const categories = [
  { icon: Utensils,  label: "Food",           spent: 680,  budgeted: 800,   pct: 85,  remaining: 120,  overBudget: false, isSavings: false },
  { icon: Home,      label: "Housing",         spent: 1800, budgeted: 1800,  pct: 100, remaining: 0,    overBudget: false, isSavings: false },
  { icon: Tv,        label: "Entertainment",   spent: 375,  budgeted: 300,   pct: 125, deficit: -75,    overBudget: true,  isSavings: false },
  { icon: Car,       label: "Transportation",  spent: 168,  budgeted: 400,   pct: 42,  remaining: 232,  overBudget: false, isSavings: false },
  { icon: PiggyBank, label: "Savings",         spent: 120,  budgeted: 1200,  pct: 10,  required: 1080,  overBudget: false, isSavings: true, contribution: 120, target: 1200 },
];

export function BudgetCategoryGrid() {
  return (
    <div className="grid grid-cols-3 gap-4">
      {categories.map((c) => (
        <div key={c.label} className="rounded-3xl bg-white border border-slate-100 shadow-sm p-5 flex flex-col gap-3">
          <div className="flex items-start justify-between">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-slate-100">
              <c.icon className="h-5 w-5 text-slate-600" />
            </div>
            <div className="flex flex-col items-end">
              <span className={cn("text-sm font-bold", c.overBudget ? "text-red-500" : "text-teal-600")}>{c.pct}%</span>
              {c.overBudget && <span className="text-[9px] font-bold uppercase tracking-wider text-red-400">Over Budget</span>}
            </div>
          </div>
          <h3 className="text-lg font-bold text-slate-900">{c.label}</h3>
          <div className="grid grid-cols-2 gap-1">
            <div>
              <p className="text-[10px] uppercase tracking-widest text-slate-400 font-semibold">{c.isSavings ? "Contribution" : "Spent"}</p>
              <p className={cn("text-base font-bold", c.overBudget ? "text-red-500" : "text-slate-900")}>
                ${(c.isSavings ? c.contribution! : c.spent).toLocaleString("en-US", { minimumFractionDigits: 2 })}
              </p>
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-widest text-slate-400 font-semibold">{c.isSavings ? "Target" : "Budgeted"}</p>
              <p className="text-base font-bold text-slate-400">
                ${(c.isSavings ? c.target! : c.budgeted).toLocaleString("en-US", { minimumFractionDigits: 2 })}
              </p>
            </div>
          </div>
          <div className="h-1.5 w-full rounded-full bg-slate-100">
            <div className={cn("h-1.5 rounded-full transition-all", c.overBudget ? "bg-red-500" : "bg-teal-600")}
              style={{ width: `${Math.min(c.pct, 100)}%` }} />
          </div>
          <p className="text-xs text-slate-500">
            {c.overBudget
              ? <>Deficit: <span className="font-bold text-red-500">-${Math.abs(c.deficit!).toFixed(2)}</span></>
              : c.isSavings
                ? <>Required: <span className="font-bold">${c.required!.toLocaleString("en-US", { minimumFractionDigits: 2 })}</span></>
                : <>Remaining: <span className="font-bold">${c.remaining!.toFixed(2)}</span></>
            }
          </p>
        </div>
      ))}

      <button className="rounded-3xl bg-slate-100 border border-dashed border-slate-300 flex flex-col items-center justify-center gap-2 min-h-50 hover:bg-slate-200 transition-colors group">
        <div className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-slate-400 group-hover:border-slate-600 transition-colors">
          <Plus className="h-5 w-5 text-slate-500 group-hover:text-slate-700" />
        </div>
        <span className="text-sm font-semibold text-slate-600 group-hover:text-slate-800">Add New Category</span>
      </button>
    </div>
  );
}