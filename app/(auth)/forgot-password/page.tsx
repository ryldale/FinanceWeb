"use client";

import { forgotPassword } from "@/app/lib/api/auth";
import { useState } from "react";
import Link from "next/link";
import { Mail, ArrowRight, ArrowLeft, RotateCcwSquare } from "lucide-react";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    try {
      setError("");
      setLoading(true);
      await forgotPassword(email);
      setSuccess("Reset link sent! Check your email.");
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4">
      {/* Icon */}
      <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-full border  bg-black">
        <RotateCcwSquare className="h-6 w-6 text-white" />
      </div>

      {/* Heading */}
      <h1 className="text-4xl font-extrabold mb-3 text-center">
        Forgot Password?
      </h1>
      <p className="text-slate-400 text-center text-sm max-w-xs mb-10 leading-relaxed">
        Enter your email to receive a reset link
      </p>

      {/* Card */}
      <div className="w-full max-w-md rounded-3xl bg-white p-8 shadow-xl">
        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          {/* Email field */}
          <div className="flex flex-col gap-2">
            <label className="text-sm font-bold text-slate-800">
              Email Address
            </label>
            <div className="flex items-center gap-3 rounded-xl bg-slate-100 px-4 py-3.5">
              <Mail className="h-4 w-4 shrink-0 text-slate-400" />
              <input
                type="email"
                placeholder="name@atelier.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="flex-1 bg-transparent text-sm text-slate-700 placeholder:text-slate-400 outline-none"
              />
            </div>
          </div>

          {/* Error / success */}
          {error && (
            <p className="rounded-xl bg-red-50 px-4 py-2.5 text-xs font-medium text-red-600">
              {error}
            </p>
          )}
          {success && (
            <p className="rounded-xl bg-teal-50 px-4 py-2.5 text-xs font-medium text-teal-700">
              {success}
            </p>
          )}

          {/* Submit */}
          <button
            type="submit"
            disabled={loading}
            className="flex items-center justify-center gap-2 rounded-xl bg-slate-900 py-4 text-sm font-semibold text-white hover:bg-slate-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? "Sending..." : "Send Reset Link"}
            {!loading && <ArrowRight className="h-4 w-4" />}
          </button>

          {/* Back to login */}
          <Link
            href="/"
            className="flex items-center justify-center gap-1.5 text-sm font-semibold text-teal-700 hover:text-teal-600 transition-colors mt-2"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Login
          </Link>
        </form>
      </div>
    </div>
  );
}