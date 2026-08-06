"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function LoginPage() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const [payment, setPayment] = useState<any>(null);

  useEffect(() => {
    function receive(event: MessageEvent) {
      if (event.origin !== "http://localhost:5173") return;

      setPayment(event.data);
    }

    window.addEventListener("message", receive);

    return () => window.removeEventListener("message", receive);
  }, []);

  const router = useRouter();
  async function loginFunction() {
    let req = await fetch("/api/login/sender", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        username: username,
        password: password,
        payment: payment,
      }),
    });
    let response = await req.json();
    const paymentDetails = {
      receiverId: response.accountId,
      senderId: payment.senderId,
      amount: payment.amount,
      contractId: payment.contractId,
      token: payment.token,
    };

    sessionStorage.setItem("payment", JSON.stringify(paymentDetails));
    router.push("/payment-details");
  }

  return (
    <main className="min-h-screen bg-zinc-50 flex flex-row justify-center w-screen">
      <div className="max-w-[1200px] self center">
        <div className="grid min-h-screen lg:grid-cols-2">
          {/* Left Side */}
          <section className="hidden lg:flex flex-col justify-between bg-gradient-to-br from-indigo-950 via-slate-900 to-slate-950 p-14 text-white">
            <div>
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-600 text-xl font-bold">
                  P
                </div>

                <div>
                  <h1 className="text-2xl font-bold">PayFlow</h1>

                  <p className="text-sm text-slate-400">
                    Secure Payment Platform
                  </p>
                </div>
              </div>
            </div>

            <div className="max-w-lg">
              <span className="rounded-full border border-blue-500/40 bg-blue-500/10 px-4 py-1 text-sm text-blue-300">
                Trusted by thousands
              </span>

              <h2 className="mt-6 text-5xl font-bold leading-tight">
                Fast, Secure &
                <br />
                Reliable Payments.
              </h2>

              <p className="mt-6 text-lg leading-8 text-slate-300">
                Manage payments, monitor transactions, and securely process
                transfers from one centralized dashboard.
              </p>

              <div className="mt-12 grid grid-cols-3 gap-5">
                <div className="rounded-2xl border border-slate-700 bg-slate-900/70 p-5">
                  <h3 className="text-3xl font-bold">$5M+</h3>
                  <p className="mt-2 text-sm text-slate-400">
                    Payments Processed
                  </p>
                </div>

                <div className="rounded-2xl border border-slate-700 bg-slate-900/70 p-5">
                  <h3 className="text-3xl font-bold">99.99%</h3>
                  <p className="mt-2 text-sm text-slate-400">Uptime</p>
                </div>

                <div className="rounded-2xl border border-slate-700 bg-slate-900/70 p-5">
                  <h3 className="text-3xl font-bold">256-bit</h3>
                  <p className="mt-2 text-sm text-slate-400">Encryption</p>
                </div>
              </div>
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
                  Welcome Back
                </h2>

                <p className="mt-3 text-slate-500">
                  Sign in to your payment dashboard.
                </p>
              </div>

              <div className="space-y-6 text-slate-500">
                <div>
                  <label className="mb-2 block text-sm font-medium">
                    Username
                  </label>

                  <input
                    type="text"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder="Your Username"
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
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none transition focus:border-blue-600"
                  />
                </div>

                <button
                  onClick={loginFunction}
                  className="w-full rounded-xl bg-blue-600 py-3 font-semibold text-white transition hover:bg-blue-700"
                >
                  Sign In
                </button>
              </div>

              <div className="mt-8 rounded-xl border border-slate-200 bg-slate-50 p-4">
                <h3 className="font-semibold text-slate-900">Secure Login</h3>

                <p className="mt-1 text-sm text-slate-500">
                  Your credentials are protected using industry-standard
                  encryption and secure authentication protocols.
                </p>
              </div>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
