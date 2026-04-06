export async function getDashboard() {
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/dashboard`, {
    method: "GET",
    credentials: "include", // include cookies
  });

  const result = await res.json();

  if (!res.ok) {
    throw new Error(result.message || "Failed to fetch dashboard");
  }

  return result;
}
