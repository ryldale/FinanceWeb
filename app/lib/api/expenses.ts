type CreateExpenseData = {
  title: string;
  category: string;
  date: string;
  currency: string;
  amount: string;
  paymentMethod: "bank" | "credit" | "cash";
};

const API_URL = process.env.NEXT_PUBLIC_API_URL;

export async function createExpense(data: CreateExpenseData) {
  const res = await fetch(`${API_URL}/api/expenses/create`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    credentials: "include",
    body: JSON.stringify(data),
  });

  const result = await res.json();

  if (!res.ok) {
    throw new Error(result.message || "Failed to create expense");
  }

  return result;
}