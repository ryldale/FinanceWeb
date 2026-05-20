"use client";

import Link from "next/link";
import { CreditCard, Target, ChevronRight } from "lucide-react";

const actions = [
  {
    label: "Add Expense",
    href: "/expenses/new",
    icon: CreditCard,
  },
  {
    label: "Set Budget",
    href: "/budgets/new",
    icon: Target,
  },
];

export function QuickActions() {
  return (
    <div className="flex flex-col gap-3">
      {/* Quick Actions card */}
      <div className="rounded-3xl bg-white border border-slate-100 shadow-sm p-5">
        <h2 className="text-lg font-bold text-slate-900 mb-4">Quick Actions</h2>
        <div className="flex flex-col gap-3">
          {actions.map((action) => (
            <Link
              key={action.label}
              href={action.href}
              className="flex items-center gap-4 rounded-2xl bg-slate-100 px-4 py-4 hover:bg-slate-200 transition-colors group"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white shadow-sm">
                <action.icon className="h-5 w-5 text-slate-700" />
              </div>
              <span className="flex-1 font-semibold text-slate-800">{action.label}</span>
              <ChevronRight className="h-4 w-4 text-slate-400 group-hover:text-slate-600 transition-colors" />
            </Link>
          ))}
        </div>
      </div>

      {/* Premium banner */}
      <div className="relative overflow-hidden rounded-3xl min-h-[140px] bg-slate-900">
        {/* Background gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-teal-900/60 via-slate-900/80 to-slate-900" />
        {/* Decorative glow */}
        <div className="absolute -right-6 -top-6 h-32 w-32 rounded-full bg-teal-600/20 blur-2xl" />
        <div className="relative z-10 flex flex-col justify-end h-full p-5 pt-10">
          <p className="text-[10px] font-semibold uppercase tracking-widest text-teal-400 mb-1">
            Premium Feature
          </p>
          <p className="text-lg font-bold leading-snug text-white">
            Financial AI Insights are now live.
          </p>
        </div>
      </div>
    </div>
  );
}