"use client";

import { useEffect, useState } from "react";

interface PaymentResult {
  success: boolean;
  sender: string;
  receiver: string;
  amount: number;
  transactionId: string;
  status: string;
}

export default function PaymentResultPage() {
  const [payment, setPayment] = useState<PaymentResult | null>(null);

  useEffect(() => {
    const stored = sessionStorage.getItem("paymentResult");

    if (stored) {
      setPayment(JSON.parse(stored));
    }
  }, []);

  if (!payment) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-slate-950 text-white">
        <p>Loading payment result...</p>
      </main>
    );
  }

  const success = payment.success;

  return (
    <main className="min-h-screen bg-slate-950">
      <div className="grid min-h-screen lg:grid-cols-2">
        {/* Left Panel */}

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
            <span
              className={`rounded-full px-4 py-1 text-sm ${
                success
                  ? "bg-green-500/20 text-green-300"
                  : "bg-red-500/20 text-red-300"
              }`}
            >
              {success
                ? "Payment Successful"
                : "Payment Failed"}
            </span>

            <h2 className="mt-6 text-5xl font-bold leading-tight">
              {success
                ? "Transaction\nCompleted."
                : "Transaction\nFailed."}
            </h2>

            <p className="mt-6 text-lg leading-8 text-slate-300">
              {success
                ? "Your payment has been securely processed."
                : "Your payment could not be completed."}
            </p>

            <div className="mt-10 rounded-xl bg-slate-900/70 p-5">
              <p className="text-sm text-slate-400">
                Amount
              </p>

              <h3 className="mt-2 text-4xl font-bold text-emerald-400">
                ₹{payment.amount.toLocaleString()}
              </h3>
            </div>
          </div>

          <div className="text-sm text-slate-500">
            PCI DSS Compliant • AES-256 Encryption • Fraud Protection
          </div>
        </section>

        {/* Right Panel */}

        <section className="flex items-center justify-center bg-white px-6 py-12">
          <div className="w-full max-w-md">
            <div className="mb-10 flex flex-col items-center">
              <div
                className={`mb-6 flex h-24 w-24 items-center justify-center rounded-full text-5xl ${
                  success
                    ? "bg-green-100 text-green-600"
                    : "bg-red-100 text-red-600"
                }`}
              >
                {success ? "✓" : "✕"}
              </div>

              <h2 className="text-4xl font-bold text-slate-900 text-center">
                {success
                  ? "Payment Successful"
                  : "Payment Failed"}
              </h2>

              <p className="mt-3 text-center text-slate-500">
                {success
                  ? "The transaction has been completed successfully."
                  : "The transaction could not be completed."}
              </p>
            </div>

            <div className="space-y-5 rounded-2xl border border-slate-200 p-6">
              <Detail
                label="Sender"
                value={payment.sender}
              />

              <Detail
                label="Receiver"
                value={payment.receiver}
              />

              <Detail
                label="Amount"
                value={`₹${payment.amount.toLocaleString()}`}
                highlight
              />

              <Detail
                label="Transaction ID"
                value={payment.transactionId}
                mono
              />

              <div className="pt-3">
                <span
                  className={`rounded-full px-4 py-2 text-sm font-semibold ${
                    success
                      ? "bg-green-100 text-green-700"
                      : "bg-red-100 text-red-700"
                  }`}
                >
                  {payment.status}
                </span>
              </div>
            </div>

            <button
              onClick={() => window.close()}
              className="mt-8 w-full rounded-xl bg-blue-600 py-3 font-semibold text-white transition hover:bg-blue-700"
            >
              Close Window
            </button>
          </div>
        </section>
      </div>
    </main>
  );
}

function Detail({
  label,
  value,
  highlight = false,
  mono = false,
}: {
  label: string;
  value: string;
  highlight?: boolean;
  mono?: boolean;
}) {
  return (
    <div className="flex items-center justify-between border-b border-slate-200 pb-4">
      <span className="text-slate-500">
        {label}
      </span>

      <span
        className={`font-semibold ${
          highlight
            ? "text-emerald-600"
            : mono
            ? "font-mono text-sm"
            : "text-slate-900"
        }`}
      >
        {value}
      </span>
    </div>
  );
}
