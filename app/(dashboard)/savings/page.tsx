import { GoalCards } from "@/components/savings/GoalCards";
import { SavingsHero } from "@/components/savings/SavingsHero";
import { SavingsProjection } from "@/components/savings/SavingsProjection";
import { TotalValueCard } from "@/components/savings/TotalValueCard";


export default function SavingsPage() {
  return (
    <div className="flex flex-col gap-12">
      <SavingsHero />
      <GoalCards />
      <div className="grid grid-cols-[1fr_280px] gap-4">
        <SavingsProjection />
        <TotalValueCard />
      </div>
    </div>
  );
}