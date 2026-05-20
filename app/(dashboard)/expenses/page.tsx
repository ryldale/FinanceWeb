import { ExpensesHeader }       from "@/components/expenses/ExpensesHeader";
import { ExpensesFilterBar }    from "@/components/expenses/ExpensesFilterBar";
import { ExpensesTable }        from "@/components/expenses/ExpensesTable";
import { ExpensesSummaryCards } from "@/components/expenses/ExpensesSummaryCards";

export default function ExpensesPage() {
  return (
    <div className="flex flex-col gap-12">
      <ExpensesHeader />
      <ExpensesFilterBar />
      <ExpensesTable />
      <ExpensesSummaryCards />
    </div>
  );
}