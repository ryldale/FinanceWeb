"use client";
import { login } from "@/app/lib/api/auth";
import { useState } from "react";
import { AuthCredentials } from "@/shared/types/auth";
import { useRouter } from "next/navigation";

export default function Login() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    try {
      setError(""); // reset error

      const data: AuthCredentials = { email, password };
      await login(data);

      router.push("/dashboard");
    } catch (error: any) {
      setError(error.message);
    }
  }

  return (
    <>
      <div>Orbit Wallet</div>
      <div>Welcome Back</div>
      <div>Log in to your Orbit account</div>

      <form onSubmit={handleSubmit}>
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        

        <button type="submit">Login</button>
        {error && <p style={{ color: "red" }}>{error}</p>}
      </form>
    </>
  );
}
