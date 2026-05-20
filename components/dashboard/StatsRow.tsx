import {
  TrendingUp,
  TrendingDown,
  PieChart,
  PiggyBank,
  ShieldCheck,
} from "lucide-react";
import { cn } from "@/lib/utils";

type DashboardStats = {
  totalIncome?: number;
  totalExpenses?: number;
  remainingBudget?: number;
  totalSavings?: number;
  budgetUsedPercent?: number;

  incomeChangePercent?: number;
  expensesChangePercent?: number;
};

type StatsRowProps = {
  stats?: DashboardStats;
};

function formatMoney(value: number) {
  return `$${value.toLocaleString()}`;
}

export function StatsRow({ stats }: StatsRowProps) {
  const safeStats = {
    totalIncome: stats?.totalIncome ?? 0,
    totalExpenses: stats?.totalExpenses ?? 0,
    remainingBudget: stats?.remainingBudget ?? 0,
    totalSavings: stats?.totalSavings ?? 0,
    budgetUsedPercent: stats?.budgetUsedPercent ?? 0,
    incomeChangePercent: stats?.incomeChangePercent ?? 0,
    expensesChangePercent: stats?.expensesChangePercent ?? 0,
  };

  const statCards = [
    {
      label: "Total Income",
      value: formatMoney(safeStats.totalIncome),
      badge: `${safeStats.incomeChangePercent > 0 ? "+" : ""}${safeStats.incomeChangePercent}%`,
      badgePositive: safeStats.incomeChangePercent >= 0,
      icon: TrendingUp,
      iconBg: "bg-teal-100",
      iconColor: "text-teal-500",
      watermarkIcon: "💰",
      dark: false,
    },
    {
      label: "Total Expenses",
      value: formatMoney(safeStats.totalExpenses),
      badge: `${safeStats.expensesChangePercent > 0 ? "+" : ""}${safeStats.expensesChangePercent}%`,
      badgePositive: safeStats.expensesChangePercent <= 0,
      icon: TrendingDown,
      iconBg: "bg-red-100",
      iconColor: "text-red-400",
      watermarkIcon: "🧾",
      dark: false,
    },
    {
      label: "Remaining Budget",
      value: formatMoney(safeStats.remainingBudget),
      sub: `${safeStats.budgetUsedPercent}% of monthly limit`,
      progress: safeStats.budgetUsedPercent,
      icon: PieChart,
      iconBg: "bg-slate-100",
      iconColor: "text-slate-500",
      dark: false,
    },
    {
      label: "Total Savings",
      value: formatMoney(safeStats.totalSavings),
      sub: "Elite Tier Status",
      icon: PiggyBank,
      iconBg: "bg-white/10",
      iconColor: "text-white",
      dark: true,
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {statCards.map((stat, i) => (
        <div
          key={i}
          className={cn(
            "relative flex min-h-45 flex-col justify-between overflow-hidden rounded-3xl p-6",
            stat.dark
              ? "bg-slate-900 text-white"
              : "border border-slate-100 bg-white text-slate-900 shadow-sm",
          )}
        >
          <div className="flex items-start justify-between">
            <div
              className={cn(
                "flex h-11 w-11 items-center justify-center rounded-2xl",
                stat.iconBg,
              )}
            >
              <stat.icon className={cn("h-5 w-5", stat.iconColor)} />
            </div>

            {"badge" in stat && (
              <span
                className={cn(
                  "rounded-full px-2.5 py-1 text-xs font-semibold",
                  stat.badgePositive
                    ? "bg-teal-50 text-teal-600"
                    : "bg-red-50 text-red-500",
                )}
              >
                {stat.badge}
              </span>
            )}

            {"progress" in stat && (
              <div className="mt-2 w-20">
                <div className="h-1 w-full rounded-full bg-slate-100">
                  <div
                    className="h-1 rounded-full bg-teal-600"
                    style={{
                      width: `${Math.min(stat.progress ?? 0, 100)}%`,
                    }}
                  />
                </div>
              </div>
            )}

            {stat.dark && <ShieldCheck className="h-5 w-5 text-white/30" />}
          </div>

          <div className="mt-6">
            <p
              className={cn(
                "text-sm font-medium",
                stat.dark ? "text-slate-400" : "text-slate-500",
              )}
            >
              {stat.label}
            </p>

            <p
              className={cn(
                "mt-1 text-3xl font-bold tracking-tight",
                stat.dark ? "text-white" : "text-slate-900",
              )}
            >
              {stat.value}
            </p>

            {"sub" in stat && stat.sub && (
              <p className="mt-1 text-xs text-slate-400">{stat.sub}</p>
            )}
          </div>

          {!stat.dark && (
            <div className="pointer-events-none absolute bottom-3 right-4 select-none text-5xl opacity-[0.04]">
              {"watermarkIcon" in stat ? stat.watermarkIcon : null}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
