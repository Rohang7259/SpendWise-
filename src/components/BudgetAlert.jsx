import { useExpenses } from "../context/ExpenseContext";

function BudgetAlert() {
  const { totalSpent, budget } = useExpenses();

  if (budget <= 0 || totalSpent <= budget * 0.8) {
    return null;
  }

  const isExceeded = totalSpent > budget;
  const usedPercent = Math.round((totalSpent / budget) * 100);

  return (
    <div
      className={`p-4 rounded-xl border text-sm font-medium flex items-center justify-between ${
        isExceeded
          ? "bg-red-50 border-red-200 text-red-800"
          : "bg-amber-50 border-amber-200 text-amber-800"
      }`}
    >
      <span>
        {isExceeded
          ? `Budget exceeded! You have spent ₹${totalSpent} out of ₹${budget} (${usedPercent}%).`
          : `Warning: You have used ${usedPercent}% of your ₹${budget} monthly budget.`}
      </span>
    </div>
  );
}

export default BudgetAlert;
