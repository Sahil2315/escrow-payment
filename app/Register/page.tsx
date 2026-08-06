"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function RegisterPage() {
  const router = useRouter();

  const [accountId, setAccountId] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleRegister(e: React.FormEvent) {
    e.preventDefault();

    setLoading(true);
    setError("");

    try {
      const response = await fetch("/api/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          accountId,
          username,
          password,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message);
      }

      alert("Registration Successful!");

      router.push("/");
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Registration failed."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-slate-950">
      <div className="grid min-h-screen lg:grid-cols-2">
        {/* Left Side */}

        <section className="hidden lg:flex flex-col justify-between bg-gradient-to-br from-indigo-950 via-slate-900 to-slate-950 p-14 text-white">
          <div>
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-600 text-xl font-bold">
                P
              </div>

              <div>
                <h1 className="text-2xl font-bold">
                  PayFlow
                </h1>

                <p className="text-sm text-slate-400">
                  Secure Payment Platform
                </p>
              </div>
            </div>
          </div>

          <div className="max-w-lg">
            <span className="rounded-full border border-blue-500/40 bg-blue-500/10 px-4 py-1 text-sm text-blue-300">
              Create your account
            </span>

            <h2 className="mt-6 text-5xl font-bold leading-tight">
              Join
              <br />
              PayFlow.
            </h2>

            <p className="mt-6 text-lg leading-8 text-slate-300">
              Register your payment account to securely authenticate
              transactions.
            </p>
          </div>

          <div className="text-sm text-slate-500">
            PCI DSS Compliant • End-to-End Encryption • Fraud Detection
          </div>
        </section>

        {/* Right Side */}

        <section className="flex items-center justify-center bg-white px-6">
          <div className="w-full max-w-md">
            <div className="mb-10">
              <h2 className="text-4xl font-bold text-slate-900">
                Create Account
              </h2>

              <p className="mt-3 text-slate-500">
                Register to use the payment platform.
              </p>
            </div>

            <form
              onSubmit={handleRegister}
              className="space-y-6 text-slate-500"
            >
              <div>
                <label className="mb-2 block text-sm font-medium">
                  Account ID
                </label>

                <input
                  type="text"
                  value={accountId}
                  onChange={(e) =>
                    setAccountId(e.target.value)
                  }
                  className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none transition focus:border-blue-600"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium">
                  Username
                </label>

                <input
                  value={username}
                  onChange={(e) =>
                    setUsername(e.target.value)
                  }
                  className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none transition focus:border-blue-600"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium">
                  Password
                </label>

                <input
                  type="password"
                  value={password}
                  onChange={(e) =>
                    setPassword(e.target.value)
                  }
                  className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none transition focus:border-blue-600"
                />
              </div>

              {error && (
                <p className="text-sm text-red-600">
                  {error}
                </p>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full rounded-xl bg-blue-600 py-3 font-semibold text-white transition hover:bg-blue-700 disabled:opacity-60"
              >
                {loading
                  ? "Creating Account..."
                  : "Register"}
              </button>
            </form>

            <div className="mt-8 rounded-xl border border-slate-200 bg-slate-50 p-4">
              <h3 className="font-semibold text-slate-900">
                Already have an account?
              </h3>

              <button
                onClick={() => router.push("/")}
                className="mt-2 text-blue-600 hover:underline"
              >
                Sign In
              </button>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}