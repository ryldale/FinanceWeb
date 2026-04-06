"use client";
import { signUp } from "@/app/lib/api/auth";
import { useState } from "react";
import { SignUpData } from "@/shared/types/auth";

export default function SignUp() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.BaseSyntheticEvent) {
    e.preventDefault();

    if (loading) return;

    setLoading(true);

    try {
      const data: SignUpData = {
        fullname: fullName,
        email,
        password,
      };

      const result = await signUp(data);
      console.log(result);
    } catch (err: any) {
      console.error(err.message);

      if (err.message.includes("security purposes")) {
        alert("Please wait a few seconds before trying again.");
      } else {
        alert(err.message);
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <div>Create Account</div>
      <div>Join Orbit to manage your finances</div>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Full Name"
          value={fullName}
          onChange={(e) => {
            setFullName(e.target.value);
          }}
        />
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
          }}
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => {
            setPassword(e.target.value);
          }}
        />

        <button type="submit" disabled={loading}>
          {loading ? "Signing up..." : "Sign Up"}
        </button>
      </form>
    </>
  );
}
