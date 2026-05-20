import { BudgetCategoryGrid } from "@/components/budget/BudgetCategoryGrid";
import { BudgetHeader } from "@/components/budget/BudgetHeader";
import { BudgetSummaryRow } from "@/components/budget/BudgetSummaryRow";
import { SpendingForecastBanner } from "@/components/budget/SpendingForecastBanner";


export default function BudgetPage() {
  return (
    <div className="flex flex-col gap-12">
      <BudgetHeader />
      <BudgetSummaryRow />
      <BudgetCategoryGrid />
      <SpendingForecastBanner />
    </div>
  );
}