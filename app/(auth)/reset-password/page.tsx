"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { resetPassword } from "@/app/lib/api/auth";

export default function ResetPassword() {
  const router = useRouter();

  const [newPassword, setNewPassword] = useState("");
  const [confirmNewPassword, setConfirmNewPassword] = useState("");
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    try {
      setError("");
      await resetPassword(newPassword, confirmNewPassword);
    } catch (error: any) {
      setError(error.message);
    }
  }

  return (
    <>
      <div>Reset Password</div>
      <div>Enter your new password below to secure your account access.</div>

      <form onSubmit={handleSubmit}>
        <input
          type="password"
          placeholder="Min. 8 characters"
          value={newPassword}
          onChange={(e) => setNewPassword(e.target.value)}
        />

        <input
          type="password"
          placeholder="Confirm your entrys"
          value={confirmNewPassword}
          onChange={(e) => setConfirmNewPassword(e.target.value)}
        />

        <button type="submit">Reset Password</button>

        {error && <p style={{ color: "red" }}>{error}</p>}
      </form>
    </>
  );
}
