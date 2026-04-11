"use client";

import { getDashboard } from "@/app/lib/api/dashboard";
import { useEffect, useState } from "react";

const Dashboard = () => {
  const [fullname, setFullname] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchData() {
      try {
        const data = await getDashboard();
        setFullname(data.user.fullname);
      } catch (err: unknown) {
        if (err instanceof Error) {
          setError(err.message);
        } else {
          setError("An unknown error occurred");
        }
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, []);

  if (loading) return <div>Loading...</div>;
  if (error) return <div>{error}</div>;

  return (
    <div>
      <h1>Welcome, {fullname}!</h1>
    </div>
  );
};

export default Dashboard;
