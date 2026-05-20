"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  PlusCircle,
  Landmark,
  CreditCard,
  Banknote,
  CloudUpload,
  ShieldCheck,
  BadgeCheck,
  ChevronDown,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { createExpense } from "@/app/lib/api/expenses";

type PaymentMethod = "bank" | "credit" | "cash";

const categories = [
  { value: "technology", label: "Technology & SaaS" },
  { value: "marketing", label: "Marketing & Growth" },
  { value: "operations", label: "General Operations" },
  { value: "travel", label: "Corporate Travel" },
];

const currencies = ["PHP", "USD"];

const paymentMethods: {
  key: PaymentMethod;
  label: string;
  icon: typeof Landmark;
}[] = [
  { key: "bank", label: "Bank", icon: Landmark },
  { key: "credit", label: "Credit", icon: CreditCard },
  { key: "cash", label: "Cash", icon: Banknote },
];

export function AddExpenseForm() {
  const router = useRouter();

  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("");
  const [date, setDate] = useState("");
  const [currency, setCurrency] = useState("PHP");
  const [amount, setAmount] = useState("");
  const [payment, setPayment] = useState<PaymentMethod>("bank");
  const [dragOver, setDragOver] = useState(false);
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    try {
      setError("");
      setLoading(true);
      await createExpense({
        title,
        category,
        date,
        currency,
        amount,
        paymentMethod: payment,
      });
      setSaved(true);
      setTimeout(() => router.push("/expenses"), 1500);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="w-full max-w-2xl mx-auto">
      {/* Header */}
      <div className="mb-10 space-y-2">
        <div className="flex items-center gap-2 text-teal-700 font-semibold text-xs tracking-widest uppercase">
          <PlusCircle className="h-4 w-4" />
          Transaction Entry
        </div>
        <h1 className="text-4xl font-extrabold tracking-tight text-slate-900">
          Add Expense
        </h1>
        <p className="text-sm text-slate-400">
          Input your transaction details for institutional-grade tracking.
        </p>
      </div>

      {/* Card */}
      <div className="relative rounded-3xl bg-white shadow-sm border border-slate-100 p-8 md:p-12 overflow-hidden">
        {/* Teal top accent */}
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-teal-600 to-transparent" />

        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Title */}
          <div className="flex flex-col gap-2">
            <label className="text-sm font-semibold text-slate-500">
              Expense Title
            </label>
            <input
              type="text"
              placeholder="e.g., Monthly Cloud Infrastructure"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
              className="w-full rounded-xl bg-slate-100 px-4 py-4 text-sm text-slate-800 placeholder:text-slate-400 outline-none focus:ring-2 focus:ring-teal-500/30 transition-all"
            />
          </div>

          {/* Category + Date */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="flex flex-col gap-2">
              <label className="text-sm font-semibold text-slate-500">
                Category
              </label>
              <div className="relative">
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  required
                  className="w-full appearance-none rounded-xl bg-slate-100 px-4 py-4 text-sm text-slate-800 outline-none focus:ring-2 focus:ring-teal-500/30 transition-all cursor-pointer"
                >
                  <option value="" disabled>
                    Select category
                  </option>
                  {categories.map((c) => (
                    <option key={c.value} value={c.value}>
                      {c.label}
                    </option>
                  ))}
                </select>
                <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400 pointer-events-none" />
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-sm font-semibold text-slate-500">
                Date
              </label>
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                required
                className="w-full rounded-xl bg-slate-100 px-4 py-4 text-sm text-slate-800 outline-none focus:ring-2 focus:ring-teal-500/30 transition-all"
              />
            </div>
          </div>

          {/* Amount */}
          <div className="rounded-2xl bg-slate-50 border border-slate-100 p-6 flex flex-col gap-3">
            <label className="text-sm font-semibold text-slate-500">
              Amount
            </label>
            <div className="flex items-center gap-3">
              {/* Currency */}
              <div className="relative">
                <select
                  value={currency}
                  onChange={(e) => setCurrency(e.target.value)}
                  className="appearance-none rounded-xl bg-white border border-slate-200 pl-4 pr-9 py-4 text-sm font-bold text-slate-800 outline-none focus:ring-2 focus:ring-teal-500/30 transition-all cursor-pointer"
                >
                  {currencies.map((c) => (
                    <option key={c}>{c}</option>
                  ))}
                </select>
                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-400 pointer-events-none" />
              </div>
              {/* Value */}
              <div className="relative flex-1">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-medium text-sm">
                  $
                </span>
                <input
                  type="number"
                  placeholder="0.00"
                  step="0.01"
                  min="0"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  required
                  className="w-full rounded-xl bg-white border border-slate-200 pl-8 pr-4 py-4 text-2xl font-bold text-slate-900 placeholder:text-slate-300 outline-none focus:ring-2 focus:ring-teal-500/30 transition-all"
                />
              </div>
            </div>
          </div>

          {/* Payment Method */}
          <div className="flex flex-col gap-3">
            <label className="text-sm font-semibold text-slate-500">
              Payment Method
            </label>
            <div className="grid grid-cols-3 gap-3">
              {paymentMethods.map(({ key, label, icon: Icon }) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setPayment(key)}
                  className={cn(
                    "flex flex-col items-center justify-center gap-2 rounded-xl border py-4 text-xs font-bold uppercase tracking-widest transition-all",
                    payment === key
                      ? "border-teal-600 bg-white text-teal-700"
                      : "border-transparent bg-slate-100 text-slate-500 hover:bg-slate-200",
                  )}
                >
                  <Icon className="h-5 w-5" />
                  {label}
                </button>
              ))}
            </div>
          </div>

          {/* Receipt Upload */}
          <div className="flex flex-col gap-2">
            <label className="text-sm font-semibold text-slate-500">
              Receipt Upload (Optional)
            </label>
            <div
              onDragOver={(e) => {
                e.preventDefault();
                setDragOver(true);
              }}
              onDragLeave={() => setDragOver(false)}
              onDrop={(e) => {
                e.preventDefault();
                setDragOver(false);
                const dropped = e.dataTransfer.files[0];
                if (dropped) setFile(dropped);
              }}
              onClick={() => document.getElementById("receipt-input")?.click()}
              className={cn(
                "flex flex-col items-center justify-center gap-3 rounded-2xl border-2 border-dashed p-8 cursor-pointer transition-colors",
                dragOver
                  ? "border-teal-500 bg-teal-50"
                  : "border-slate-200 bg-slate-50 hover:border-teal-400/50",
              )}
            >
              <div
                className={cn(
                  "flex h-12 w-12 items-center justify-center rounded-full transition-colors",
                  dragOver
                    ? "bg-teal-100 text-teal-600"
                    : "bg-slate-200 text-slate-400",
                )}
              >
                <CloudUpload className="h-5 w-5" />
              </div>
              <div className="text-center">
                <p className="text-sm font-semibold text-slate-700">
                  {file ? file.name : "Drop your receipt here"}
                </p>
                <p className="text-xs text-slate-400 mt-0.5">
                  PDF, JPEG, or PNG up to 10MB
                </p>
              </div>
              <input
                id="receipt-input"
                type="file"
                accept=".pdf,.jpg,.jpeg,.png"
                className="hidden"
                onChange={(e) => setFile(e.target.files?.[0] ?? null)}
              />
            </div>
          </div>

          {/* Error */}
          {error && (
            <p className="rounded-xl bg-red-50 px-4 py-2.5 text-xs font-medium text-red-600">
              {error}
            </p>
          )}

          {/* Actions */}
          <div className="flex items-center justify-end gap-3 pt-2">
            <Link
              href="/expenses"
              className="rounded-full px-8 py-3 text-sm font-semibold text-slate-500 hover:bg-slate-100 transition-colors"
            >
              Cancel
            </Link>
            <button
              type="submit"
              disabled={loading || saved}
              className={cn(
                "rounded-full px-10 py-3 text-sm font-bold text-white transition-all disabled:opacity-70",
                saved
                  ? "bg-teal-600"
                  : "bg-slate-900 hover:bg-slate-700 hover:scale-[1.02] active:scale-95",
              )}
            >
              {loading ? "Saving..." : saved ? "✓ Saved!" : "Save Expense"}
            </button>
          </div>
        </form>
      </div>

      {/* Footer meta */}
      <div className="mt-8 flex items-center justify-center gap-6 opacity-40">
        <div className="flex items-center gap-1.5">
          <ShieldCheck className="h-3.5 w-3.5" />
          <span className="text-[10px] uppercase tracking-widest font-bold">
            Encrypted Connection
          </span>
        </div>
        <div className="flex items-center gap-1.5">
          <BadgeCheck className="h-3.5 w-3.5" />
          <span className="text-[10px] uppercase tracking-widest font-bold">
            Audit Ready
          </span>
        </div>
      </div>
    </div>
  );
}
