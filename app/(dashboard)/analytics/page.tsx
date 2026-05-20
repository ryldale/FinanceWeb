// app/(dashboard)/analytics/page.tsx
import { Allocation } from "@/components/analytics/Allocation";
import { AuditTrail } from "@/components/analytics/AuditTrail";
import { CashFlowDelta } from "@/components/analytics/CashFlowDelta";
import { MonthlyExpenditure } from "@/components/analytics/MonthlyExpenditure";

export default function AnalyticsPage() {
  return (
    <div className="flex flex-col gap-12">
      {/* Row 1: line chart (wider) + donut (narrower) */}
      <div className="grid grid-cols-[1fr_300px] gap-4">
        <MonthlyExpenditure />
        <Allocation />
      </div>

      {/* Row 2: full-width grouped bar chart */}
      <CashFlowDelta />

      {/* Row 3: audit table with search + pagination */}
      <AuditTrail />
    </div>
  );
}