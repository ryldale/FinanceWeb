"use client";

import { useState } from "react";
import { Cloud, Megaphone, Building2, SquareCode, CreditCard, Landmark } from "lucide-react";
import { cn } from "@/lib/utils";

const transactions = [
  { icon: Cloud,       title: "AWS Cloud Infrastructure", sub: "Subscription • TXN-9402", category: "Technology", amount: 12450, date: "Oct 24, 2023", method: "Corporate Visa • 4421", methodIcon: CreditCard, status: "Completed" },
  { icon: Megaphone,   title: "Q4 Growth Campaign",       sub: "Marketing • TXN-8210",    category: "Marketing",  amount: 3200,  date: "Oct 22, 2023", method: "Wire Transfer",         methodIcon: Landmark,   status: "Pending"   },
  { icon: Building2,   title: "Manhattan Office Lease",   sub: "Operations • TXN-7734",   category: "Operations", amount: 45000, date: "Oct 15, 2023", method: "ACH Transfer",          methodIcon: Landmark,   status: "Completed" },
  { icon: SquareCode,  title: "GitHub Enterprise Annual", sub: "Technology • TXN-6122",   category: "Technology", amount: 1200,  date: "Oct 12, 2023", method: "Corporate Visa • 4421", methodIcon: CreditCard, status: "Completed" },
];

const statusStyle: Record<string, string> = {
  Completed: "text-teal-700",
  Pending:   "text-slate-400",
};

export function ExpensesTable() {
  const [page, setPage] = useState(1);

  return (
    <div className="rounded-3xl bg-white border border-slate-100 shadow-sm overflow-hidden">
      <div className="grid grid-cols-[2fr_1fr_1fr_1fr_1.2fr_0.8fr] text-[11px] font-semibold uppercase tracking-widest text-slate-400 px-6 py-4 border-b border-slate-100">
        <span>Title</span><span>Category</span><span>Amount</span>
        <span>Date</span><span>Method</span><span>Status</span>
      </div>

      <div className="divide-y divide-slate-50">
        {transactions.map((tx, i) => (
          <div key={i} className="grid grid-cols-[2fr_1fr_1fr_1fr_1.2fr_0.8fr] items-center px-6 py-5 hover:bg-slate-50/60 transition-colors">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-slate-100">
                <tx.icon className="h-4 w-4 text-slate-500" />
              </div>
              <div>
                <p className="text-sm font-semibold text-slate-900">{tx.title}</p>
                <p className="text-xs text-slate-400">{tx.sub}</p>
              </div>
            </div>
            <span className="inline-block rounded-full border border-slate-200 px-3 py-1 text-[11px] font-semibold uppercase tracking-wide text-slate-600 w-fit">
              {tx.category}
            </span>
            <span className="text-sm font-bold text-slate-900">${tx.amount.toLocaleString("en-US", { minimumFractionDigits: 2 })}</span>
            <span className="text-sm text-slate-500">{tx.date}</span>
            <div className="flex items-center gap-1.5 text-sm text-slate-600">
              <tx.methodIcon className="h-3.5 w-3.5 text-slate-400 shrink-0" />
              {tx.method}
            </div>
            <div className="flex items-center gap-1.5">
              <span className={cn("h-1.5 w-1.5 rounded-full inline-block", tx.status === "Completed" ? "bg-teal-500" : "bg-slate-300")} />
              <span className={cn("text-xs font-semibold uppercase tracking-wide", statusStyle[tx.status])}>{tx.status}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="flex items-center justify-between px-6 py-4 border-t border-slate-100">
        <span className="text-xs text-slate-400">Showing 1-4 of 128 transactions</span>
        <div className="flex items-center gap-1">
          <button className="flex h-8 w-8 items-center justify-center rounded-full border border-slate-200 text-slate-400 hover:bg-slate-100 text-sm">‹</button>
          {[1, 2, 3].map((p) => (
            <button key={p} onClick={() => setPage(p)}
              className={cn("flex h-8 w-8 items-center justify-center rounded-full text-sm font-semibold transition-colors",
                page === p ? "bg-slate-900 text-white" : "text-slate-500 hover:bg-slate-100"
              )}>
              {p}
            </button>
          ))}
          <button className="flex h-8 w-8 items-center justify-center rounded-full border border-slate-200 text-slate-400 hover:bg-slate-100 text-sm">›</button>
        </div>
      </div>
    </div>
  );
}