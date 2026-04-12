"use client";
import { login } from "@/app/lib/api/auth";
import { useState } from "react";
import { AuthCredentials } from "@/shared/types/auth";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";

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
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (error: any) {
      setError(error.message);
    }
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-screen">
      <div className="mb-6 text-center">
        <h1 className="text-2xl font-semibold tracking-tight">Ziery Finance</h1>
        <p className="text-sm text-muted-foreground mt-1">
          No Drama. Just Data.
        </p>
      </div>

      <Card className="w-full max-w-sm">
        <CardHeader className="text-center">
          <CardTitle>Welcome Back</CardTitle>
          <CardDescription>Log in to your Ziery account</CardDescription>
        </CardHeader>

        {/* FORM WRAP FIX */}
        <form onSubmit={handleSubmit}>
          <CardContent>
            <div className="flex flex-col gap-6">
              {/* EMAIL */}
              <div className="grid gap-2">
                <Label htmlFor="email">Email address</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="name@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>

              {/* PASSWORD */}
              <div className="grid gap-2">
                <div className="flex items-center">
                  <Label htmlFor="password">Password</Label>

                  <Link
                    href="/forgot-password"
                    className="ml-auto inline-block text-sm text-secondary underline-offset-4 hover:underline"
                  >
                    Forgot your password?
                  </Link>
                </div>

                <Input
                  id="password"
                  type="password"
                  value={password}
                  placeholder="Enter your password"
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>

              {/* ERROR */}
              {error && <p className="text-sm text-red-500">{error}</p>}
            </div>
          </CardContent>

          <CardFooter className="flex-col gap-2">
            <Button type="submit" className="w-full">
              Login
            </Button>

            <Button variant="outline" className="w-full">
              Login with Google
            </Button>
          </CardFooter>
        </form>
      </Card>

      <div className="mt-4 text-sm text-muted-foreground">
        Don’t have an account?{" "}
        <Link href="/signup" className="text-secondary hover:underline">
          Sign up
        </Link>
      </div>
    </div>
  );
}
