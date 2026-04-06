import { AuthCredentials, SignUpData } from "@/shared/types/auth";

export async function signUp(data: SignUpData) {
  const res = await fetch(`/api/auth/signup`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  return res.json();
}

export async function login(data: AuthCredentials) {
  const res = await fetch(`/api/auth/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    credentials: "include",
    body: JSON.stringify(data),
  });

  const result = await res.json();

  if (!res.ok) {
    throw new Error(result.message || "Login failed");
  }

  return result;
}

export async function forgotPassword(email: string) {
  const res = await fetch("/api/auth/forgot-password", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email }),
    credentials: "include",
  });

  const result = await res.json();
  if (!res.ok) throw new Error(result.message);
  return result;
}

export async function resetPassword(newPass: string, confirmNewPass: string) {
  const res = await fetch("/api/auth/reset-password", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ newPass, confirmNewPass }),
    credentials: "include",
  });

  const result = await res.json();
  if (!res.ok) throw new Error(result.message);
  return result;
}
