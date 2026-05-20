"use client";

import { getDashboard } from "@/app/lib/api/dashboard";
import { MonthlySummary } from "@/components/dashboard/MonthlySummary";
import { QuickActions } from "@/components/dashboard/QuickActions";
import { RecentTransactions } from "@/components/dashboard/RecentTransactions";
import { StatsRow } from "@/components/dashboard/StatsRow";
import { useEffect, useState } from "react";

type DashboardStats = {
  totalIncome?: number;
  totalExpenses?: number;
  remainingBudget?: number;
  totalSavings?: number;
  budgetUsedPercent?: number;

  incomeChangePercent?: number;
  expensesChangePercent?: number;
};

type DashboardData = {
  user: {
    id: string;
    fullname: string;
    email: string;
  };
  stats: DashboardStats;
};

const Dashboard = () => {
  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchData() {
      try {
        const dashboardData = await getDashboard();
        setData(dashboardData);
      } catch (err: unknown) {
        setError(err instanceof Error ? err.message : "An unknown error occurred");
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, []);

  if (loading) return <div>Loading...</div>;
  if (error) return <div>{error}</div>;
  if (!data) return null;

  return (
    <div className="flex flex-col gap-12">
      <StatsRow stats={data?.stats} />

      <div className="grid grid-cols-[1fr_320px] gap-4">
        <MonthlySummary />
        <QuickActions />
      </div>

      <RecentTransactions />
    </div>
  );
};

export default Dashboard;