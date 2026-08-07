"use client";

import { useEffect, useState } from "react";
import { Payment } from "../types";
import Loader from "./Loader";
import { useRouter } from "next/navigation";

export default function TestPayment() {
  let router = useRouter();
  const [payment, setPayment] = useState<Payment | null>(null);

  useEffect(() => {
    const paymentString = sessionStorage.getItem("payment");

    if (paymentString) {
      setPayment(JSON.parse(paymentString));
    }
  }, []);

  const init = async () => {
    const request = await fetch("/api/payment", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        senderId: payment?.senderId,
        receiverId: payment?.receiverId,
        amount: payment?.amount,
        offerId: payment?.offerId,
        contractId: payment?.contractId,
        token: payment?.token,
      }),
    });

    const response = await request.json();
    let paymentResult = { ...response, success: true };
    sessionStorage.setItem("paymentResult", JSON.stringify(paymentResult));
    router.push("payment-result");
  };

  if (!payment) {
    return (
      <main className="min-h-screen bg-slate-950">
        <div className="flex min-h-screen items-center justify-center">
          <Loader />
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-slate-950">
      <div className="grid min-h-screen lg:grid-cols-2">
        {/* LEFT PANEL */}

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
              Secure Transaction
            </span>

            <h2 className="mt-6 text-5xl font-bold leading-tight">
              Review your
              <br />
              Payment.
            </h2>

            <p className="mt-6 text-lg leading-8 text-slate-300">
              Verify the payment details below before authorizing the
              transaction.
            </p>

            <div className="mt-10 space-y-4">
              <div className="rounded-xl bg-slate-900/70 p-5">
                <p className="text-sm text-slate-400">Amount</p>
                <h3 className="mt-1 text-4xl font-bold text-emerald-400">
                  ₹{payment.amount}
                </h3>
              </div>

              <div className="rounded-xl bg-slate-900/70 p-5">
                <p className="text-sm text-slate-400">Transaction ID</p>

                <p className="mt-2 font-mono text-sm"></p>
              </div>
            </div>
          </div>

          <div className="text-sm text-slate-500">
            PCI DSS Compliant • AES-256 Encryption • Fraud Protection
          </div>
        </section>

        {/* RIGHT PANEL */}

        <section className="flex items-center justify-center bg-white px-6 py-12">
          <div className="w-full max-w-md">
            <div className="mb-10">
              <h2 className="text-4xl font-bold text-slate-900">
                Payment Details
              </h2>

              <p className="mt-3 text-slate-500">
                Please review the information before proceeding.
              </p>
            </div>

            <div className="space-y-5 rounded-2xl border border-slate-200 p-6">
              <Detail label="Sender" value={payment.senderId} />

              <Detail label="Receiver" value={payment.receiverId} />

              <Detail label="Amount" value={`₹${payment.amount}`} highlight />

              <Detail
                label="Transaction ID"
                value={payment.transactionId}
                mono
              />

              <button
                className="rounded bg-emerald-500 text-white px-4 py-2 hover:bg-emerald-600"
                onClick={init}
              >
                Confirm Payment
              </button>

              <div className="pt-4">
                <span
                  className={`rounded-full px-4 py-2 text-sm font-semibold ${
                    payment.status === "Completed"
                      ? "bg-green-100 text-green-700"
                      : payment.status === "Pending"
                        ? "bg-yellow-100 text-yellow-700"
                        : "bg-red-100 text-red-700"
                  }`}
                >
                  {payment.status}
                </span>
              </div>
            </div>

            <div className="mt-6 rounded-xl border border-slate-200 bg-slate-50 p-4">
              <h3 className="font-semibold text-slate-900">
                Protected Transaction
              </h3>

              <p className="mt-1 text-sm text-slate-500">
                Payments are secured using encrypted communication and verified
                through our payment gateway.
              </p>
            </div>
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
      <span className="text-slate-500">{label}</span>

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
