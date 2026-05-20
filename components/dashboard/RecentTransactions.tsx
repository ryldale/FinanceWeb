import Link from "next/link";
import { ShoppingBag, Utensils, Briefcase, Car } from "lucide-react";
import { cn } from "@/lib/utils";

const transactions = [
  {
    date: "May 24, 2024",
    vendor: "Apple Store",
    category: "Technology",
    amount: -1249.00,
    status: "completed",
    icon: ShoppingBag,
  },
  {
    date: "May 23, 2024",
    vendor: "Blue Hill Restaurant",
    category: "Dining Out",
    amount: -184.20,
    status: "completed",
    icon: Utensils,
  },
  {
    date: "May 22, 2024",
    vendor: "Salary Deposit",
    category: "Income",
    amount: 6200.00,
    status: "completed",
    icon: Briefcase,
  },
  {
    date: "May 21, 2024",
    vendor: "Uber Technologies",
    category: "Transport",
    amount: -34.50,
    status: "pending",
    icon: Car,
  },
];

const categoryStyle: Record<string, string> = {
  Technology: "bg-slate-100 text-slate-600",
  "Dining Out": "bg-slate-100 text-slate-600",
  Income: "bg-teal-50 text-teal-700",
  Transport: "bg-slate-100 text-slate-600",
};

export function RecentTransactions() {
  return (
    <div className="rounded-3xl bg-white border border-slate-100 shadow-sm p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-slate-900">Recent Transactions</h2>
        <Link href="/expenses" className="text-sm font-semibold text-teal-700 hover:text-teal-600 transition-colors">
          View All
        </Link>
      </div>

      {/* Table */}
      <div className="w-full">
        {/* Column headers */}
        <div className="grid grid-cols-[1.2fr_2fr_1.2fr_1fr_0.8fr] text-[11px] font-semibold uppercase tracking-widest text-slate-400 pb-3 border-b border-slate-100">
          <span>Date</span>
          <span>Vendor</span>
          <span>Category</span>
          <span className="text-right">Amount</span>
          <span className="text-right">Status</span>
        </div>

        {/* Rows */}
        <div className="divide-y divide-slate-50">
          {transactions.map((tx, i) => (
            <div
              key={i}
              className="grid grid-cols-[1.2fr_2fr_1.2fr_1fr_0.8fr] items-center py-4 hover:bg-slate-50/60 rounded-xl transition-colors px-1"
            >
              {/* Date */}
              <span className="text-sm text-slate-500">{tx.date}</span>

              {/* Vendor */}
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-slate-100">
                  <tx.icon className="h-4 w-4 text-slate-600" />
                </div>
                <span className="font-semibold text-slate-900 text-sm">{tx.vendor}</span>
              </div>

              {/* Category */}
              <span className={cn("inline-block rounded-full px-3 py-1 text-xs font-medium w-fit", categoryStyle[tx.category])}>
                {tx.category}
              </span>

              {/* Amount */}
              <span className={cn("text-right text-sm font-semibold", tx.amount > 0 ? "text-teal-600" : "text-slate-800")}>
                {tx.amount > 0 ? "+" : ""}${Math.abs(tx.amount).toFixed(2)}
              </span>

              {/* Status */}
              <div className="flex justify-end">
                <span
                  className={cn(
                    "rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide",
                    tx.status === "completed"
                      ? "bg-teal-50 text-teal-700"
                      : "bg-slate-100 text-slate-400"
                  )}
                >
                  {tx.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}