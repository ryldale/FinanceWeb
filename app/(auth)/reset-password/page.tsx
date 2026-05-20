"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { resetPassword } from "@/app/lib/api/auth";
import { Eye, EyeOff, CheckCircle2, Circle, ArrowLeft } from "lucide-react";

export default function ResetPassword() {
  const router = useRouter();

  const [newPassword, setNewPassword] = useState("");
  const [confirmNewPassword, setConfirmNewPassword] = useState("");
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const hasMinLength = newPassword.length >= 8;
  const hasSymbol = /[0-9!@#$%^&*]/.test(newPassword);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    try {
      setError("");
      setLoading(true);
      await resetPassword(newPassword, confirmNewPassword);
      router.push("/");
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen  flex flex-col items-center justify-center px-4">
      {/* Brand */}
      <div className="mb-8 flex flex-col items-center">
        <h2 className="text-2xl font-extrabold tracking-tight">Ziery Finance</h2>
        <p className="text-[11px] font-semibold uppercase tracking-widest text-slate-500 mt-1">
          No Drama. Just Data.
        </p>
      </div>

      {/* Card */}
      <div className="w-full max-w-md rounded-3xl bg-white p-8 shadow-xl">
        <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 mb-2">
          Reset Password
        </h1>
        <p className="text-sm text-slate-400 leading-relaxed mb-7">
          Enter your new password below to secure your account access.
        </p>

        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          {/* New Password */}
          <div className="flex flex-col gap-2">
            <label className="text-sm font-bold text-slate-800">New Password</label>
            <div className="flex items-center gap-3 rounded-xl bg-slate-100 px-4 py-3.5">
              <input
                type={showNew ? "text" : "password"}
                placeholder="Min. 8 characters"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                required
                className="flex-1 bg-transparent text-sm text-slate-700 placeholder:text-slate-400 outline-none"
              />
              <button type="button" onClick={() => setShowNew((v) => !v)} className="text-slate-400 hover:text-slate-600 transition-colors">
                {showNew ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
          </div>

          {/* Confirm Password */}
          <div className="flex flex-col gap-2">
            <label className="text-sm font-bold text-slate-800">Confirm New Password</label>
            <div className="flex items-center gap-3 rounded-xl bg-slate-100 px-4 py-3.5">
              <input
                type={showConfirm ? "text" : "password"}
                placeholder="Confirm your entry"
                value={confirmNewPassword}
                onChange={(e) => setConfirmNewPassword(e.target.value)}
                required
                className="flex-1 bg-transparent text-sm text-slate-700 placeholder:text-slate-400 outline-none"
              />
              <button type="button" onClick={() => setShowConfirm((v) => !v)} className="text-slate-400 hover:text-slate-600 transition-colors">
                {showConfirm ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
          </div>

          {/* Validation hints */}
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-1.5">
              {hasMinLength
                ? <CheckCircle2 className="h-4 w-4 text-teal-600" />
                : <Circle className="h-4 w-4 text-slate-300" />}
              <span className={`text-xs font-medium ${hasMinLength ? "text-teal-700" : "text-slate-400"}`}>
                8+ Characters
              </span>
            </div>
            <div className="flex items-center gap-1.5">
              {hasSymbol
                ? <CheckCircle2 className="h-4 w-4 text-teal-600" />
                : <Circle className="h-4 w-4 text-slate-300" />}
              <span className={`text-xs font-medium ${hasSymbol ? "text-teal-700" : "text-slate-400"}`}>
                Numbers & Symbols
              </span>
            </div>
          </div>

          {/* Error */}
          {error && (
            <p className="rounded-xl bg-red-50 px-4 py-2.5 text-xs font-medium text-red-600">
              {error}
            </p>
          )}

          {/* Submit */}
          <button
            type="submit"
            disabled={loading}
            className="flex items-center justify-center rounded-xl bg-slate-900 py-4 text-sm font-semibold text-white hover:bg-slate-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? "Resetting..." : "Reset Password"}
          </button>

          {/* Back to login */}
          <Link
            href="/"
            className="flex items-center justify-center gap-1.5 text-sm font-semibold text-teal-700 hover:text-teal-600 transition-colors mt-1"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Login
          </Link>
        </form>
      </div>
    </div>
  );
}