"use client";
import { forgotPassword } from "@/app/lib/api/auth";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function ForgotPassword() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    try {
      setError("");
      await forgotPassword(email);
      setSuccess("Reset link sent! Check your email.");
    } catch (error: any) {
      setError(error.message);
    }
  }

  return (
    <>
      <div>Forgot Password?</div>
      <div>Enter your email to receive a reset link</div>

      <form onSubmit={handleSubmit}>
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <button type="submit">Send Reset Link</button>
        
        <Link href={"/"}>Back to Login</Link>
        {error && <p style={{ color: "red" }}>{error}</p>}
        {success && <p style={{ color: "green" }}>{success}</p>}
      </form>
    </>
  );
}
